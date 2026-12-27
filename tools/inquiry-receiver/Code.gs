// Install in a private spreadsheet owned by the Eryze Google Workspace account.
const SHEET_NAME = 'Website inquiries';
const OWNER_EMAIL = 'anastasia@eryze.com';
const INTERNAL_HEADERS = ['Received at', 'Lead ID', 'Dedupe key', 'Payload hash', 'Envelope JSON', 'Owner email', 'Confirmation', 'Lifecycle'];
const CONTACT_HEADERS = ['Company', 'Name', 'Email', 'Website', 'Message', 'Callback phone', 'Callback time',
  'Landing page', 'Source', 'Medium', 'Campaign', 'Ad variant'];
const HEADERS = INTERNAL_HEADERS.concat(CONTACT_HEADERS);

function settings_() {
  return PropertiesService.getScriptProperties().getProperties();
}

function setupInquiryReceiver() {
  const settings = settings_();
  const workbook = SpreadsheetApp.openById(settings.SPREADSHEET_ID);
  const sheet = workbook.getSheetByName(SHEET_NAME) || workbook.insertSheet(SHEET_NAME);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    updateInquirySheet_(sheet);
  } finally {
    lock.releaseLock();
  }
  const timers = ScriptApp.getProjectTriggers().map(trigger => trigger.getHandlerFunction());
  if (!timers.includes('deliverInquiryEmails')) {
    ScriptApp.newTrigger('deliverInquiryEmails').timeBased().everyMinutes(5).create();
  }
  if (!timers.includes('pruneUnconvertedInquiries')) {
    ScriptApp.newTrigger('pruneUnconvertedInquiries').timeBased().everyDays(1).create();
  }
}

function updateInquirySheet_(sheet) {
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  const contactStart = INTERNAL_HEADERS.length + 1;
  sheet.getRange(1, contactStart, 1, CONTACT_HEADERS.length).setValues([CONTACT_HEADERS]);
  const count = sheet.getLastRow() - 1;
  if (count > 0) {
    const envelopes = sheet.getRange(2, 5, count, 1).getValues();
    const contactRows = envelopes.map(([value]) => {
      try {
        return contactRow_(JSON.parse(value));
      } catch {
        return CONTACT_HEADERS.map(() => '');
      }
    });
    sheet.getRange(2, contactStart, count, CONTACT_HEADERS.length).setValues(contactRows);
  }
  sheet.setFrozenRows(1);
  sheet.hideColumns(3, 3);
  sheet.setColumnWidth(contactStart + CONTACT_HEADERS.indexOf('Message'), 350);
  SpreadsheetApp.flush();
}

function contactRow_(envelope) {
  const { contact, context } = envelope;
  const source = context.attribution || {};
  return [contact.company, contact.name, contact.email, contact.website, contact.message, contact.phone,
    contact.contactTime, context.pagePath, source.utm_source, source.utm_medium, source.utm_campaign, source.utm_content]
    .map(value => typeof value === 'string' ? (/^[\s]*[=+@-]/.test(value) ? "'" + value : value) : '');
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function sheet_(settings) {
  return SpreadsheetApp.openById(settings.SPREADSHEET_ID).getSheetByName(SHEET_NAME);
}

function doPost(event) {
  const settings = settings_();
  let body;
  try {
    if (!event.postData || event.postData.contents.length > 22000) return json_({ error: 'invalid' });
    body = JSON.parse(event.postData.contents);
  } catch {
    return json_({ error: 'invalid' });
  }
  if (!body || !settings.INTAKE_TOKEN || body.token !== settings.INTAKE_TOKEN) return json_({ error: 'unauthorized' });

  const envelope = body.envelope;
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const email = envelope?.contact?.email;
  if (envelope?.version !== 1 || !uuid.test(envelope.leadId) || !uuid.test(envelope.dedupeKey) ||
      !/^[a-f0-9]{64}$/.test(envelope.payloadHash) || typeof email !== 'string' || email.length > 254 ||
      !/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(email)) return json_({ error: 'invalid' });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return json_({ error: 'rate_limited' });
  try {
    const sheet = sheet_(settings);
    const count = sheet.getLastRow() - 1;
    const recent = count > 0 ? sheet.getRange(Math.max(2, count - 98), 1, Math.min(100, count), 5).getValues() : [];
    const duplicate = count > 0
      ? sheet.getRange(2, 3, count, 1).createTextFinder(envelope.dedupeKey).matchEntireCell(true).findNext()
      : null;
    if (duplicate) {
      const [, leadId, , payloadHash] = sheet.getRange(duplicate.getRow(), 1, 1, 4).getValues()[0];
      if (payloadHash !== envelope.payloadHash) return json_({ error: 'idempotency_conflict' });
      return json_({ accepted: true, durable: true, leadId, duplicate: true, dedupeKey: envelope.dedupeKey });
    }
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    const lastDay = recent.filter(([date]) => new Date(date).getTime() >= cutoff);
    const forAddress = lastDay.filter((row) => JSON.parse(row[4]).contact.email.toLowerCase() === email.toLowerCase());
    if (lastDay.length >= 40 || forAddress.length >= 2) return json_({ error: 'rate_limited' });
    sheet.appendRow([new Date(), envelope.leadId, envelope.dedupeKey, envelope.payloadHash,
      JSON.stringify(envelope), 'pending', 'pending', 'inquiry', ...contactRow_(envelope)]);
    SpreadsheetApp.flush();
    return json_({
      accepted: true, durable: true, leadId: envelope.leadId, duplicate: false, dedupeKey: envelope.dedupeKey,
    });
  } finally {
    lock.releaseLock();
  }
}

function bookingUrl_(value) {
  // A Google booking page only. The link contains no inquiry data.
  const page = /^https:\/\/(?:calendar\.app\.google\/[\w-]+|calendar\.google\.com\/calendar\/(?:appointments\/schedules|u\/\d+\/appointments\/schedules)\/[\w-]+)\/?$/;
  return typeof value === 'string' && page.test(value) ? value : '';
}

function messages_(envelope, bookingUrl) {
  const { contact, context, leadId } = envelope;
  const bg = context.locale === 'bg';
  const offer = context.offer === 'assessment' ? 'Website assessment' : 'Project inquiry';
  const campaign = Object.entries(context.attribution ?? {}).map(([key, value]) => key + '=' + value).join('\n');
  const ownerBody = [
    'Receipt: ' + leadId, 'Request: ' + offer, 'Page: ' + context.pagePath,
    'Campaign:\n' + (campaign || 'No source recorded'),
    'Company: ' + contact.company, 'Name: ' + contact.name, 'Email: ' + contact.email,
    'Website: ' + (contact.website || '—'), 'Message:\n' + contact.message,
    ...(contact.phone ? ['Callback: ' + contact.phone + (contact.contactTime ? ' · ' + contact.contactTime : '')] : []),
  ].join('\n\n');
  const acknowledgment = bg
    ? [
        'Здравейте,',
        'Получихме запитването Ви. До два работни дни ще прегледаме сайта Ви, ако сте споделили адрес, или ще се запознаем с описанието на проекта.',
        'Можете да запазите 15-минутен разговор тук:\n' + bookingUrl,
        'Анастасия\nEryze Studio',
      ]
    : [
        'Hello,',
        'We received your inquiry. Within two business days, we’ll review your website if you shared a link, or read through your project brief.',
        'You can book a 15-minute call here:\n' + bookingUrl,
        'Anastasia\nEryze Studio',
      ];
  return [
    { to: OWNER_EMAIL, replyTo: contact.email, subject: 'Website inquiry ' + leadId, body: ownerBody },
    {
      to: contact.email, replyTo: OWNER_EMAIL, subject: bg ? 'Получихме запитването Ви · Eryze' : 'We received your inquiry · Eryze',
      body: acknowledgment.join('\n\n'),
    },
  ];
}

function deliverInquiryEmails() {
  const settings = settings_();
  const link = bookingUrl_(settings.BOOKING_URL);
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(500)) return;
  try {
    const sheet = sheet_(settings);
    const count = sheet.getLastRow() - 1;
    if (count < 1) return;
    const rows = sheet.getRange(2, 5, count, 3).getValues();
    let emailBudget = Math.min(10, MailApp.getRemainingDailyQuota());
    for (let index = 0; index < rows.length && emailBudget > 0; index++) {
      const [serialized, ownerState, acknowledgmentState] = rows[index];
      if (ownerState !== 'pending' && (acknowledgmentState !== 'pending' || !link)) continue;
      const messages = messages_(JSON.parse(serialized), link);
      for (const [offset, state] of [ownerState, acknowledgmentState].entries()) {
        if (state !== 'pending' || (offset === 1 && !link) || emailBudget === 0) continue;
        const cell = sheet.getRange(index + 2, offset + 6);
        cell.setValue('sending');
        SpreadsheetApp.flush();
        emailBudget--;
        try {
          MailApp.sendEmail({ ...messages[offset], name: 'Eryze Studio' });
          cell.setValue('sent');
        } catch {
          // Check mail records before manually resetting an uncertain send to pending.
          cell.setValue('needs_review');
        }
        SpreadsheetApp.flush();
      }
    }
  } finally {
    lock.releaseLock();
  }
}

function pruneUnconvertedInquiries() {
  const settings = settings_();
  const days = Number(settings.RETENTION_DAYS);
  if (!Number.isInteger(days) || days < 1) return;
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(500)) return;
  try {
    const sheet = sheet_(settings);
    const count = sheet.getLastRow() - 1;
    if (count < 1) return;
    const rows = sheet.getRange(2, 1, count, HEADERS.length).getValues();
    for (let index = rows.length - 1; index >= 0; index--) {
      const [received, , , , , , , lifecycle] = rows[index];
      if (lifecycle === 'inquiry' && new Date(received).getTime() < cutoff) sheet.deleteRow(index + 2);
    }
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}
