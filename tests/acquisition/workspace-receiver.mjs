import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const script = readFileSync(new URL("../../tools/inquiry-receiver/Code.gs", import.meta.url), "utf8");

test("Workspace receiver records once, sends two emails, and expires unconverted records", () => {
  const rows = [["Received at", "Lead ID"]];
  const sent = [];
  const bookingUrl = "https://calendar.app.google/synthetic-booking";
  const settings = {
    SPREADSHEET_ID: "synthetic-sheet", INTAKE_TOKEN: "synthetic-token",
    BOOKING_URL: bookingUrl, RETENTION_DAYS: "90",
  };
  const sheet = {
    getLastRow: () => rows.length,
    setFrozenRows() {},
    hideColumns() {},
    setColumnWidth() {},
    appendRow: (row) => rows.push(row),
    deleteRow: (row) => rows.splice(row - 1, 1),
    getRange(row, column, rowCount = 1, columnCount = 1) {
      return {
        setValue: (value) => { rows[row - 1][column - 1] = value; },
        setValues: (values) => {
          values.forEach((entry, r) => entry.forEach((value, c) => { rows[row - 1 + r][column - 1 + c] = value; }));
        },
        getValues: () => rows.slice(row - 1, row - 1 + rowCount).map(entry => entry.slice(column - 1, column - 1 + columnCount)),
        createTextFinder: (value) => ({
          matchEntireCell: () => ({
            findNext: () => {
              const index = rows.findIndex((entry, i) => i >= row - 1 && entry[column - 1] === value);
              return index < 0 ? null : { getRow: () => index + 1 };
            },
          }),
        }),
      };
    },
  };
  const context = vm.createContext({
    Date,
    PropertiesService: { getScriptProperties: () => ({ getProperties: () => settings }) },
    LockService: { getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }) },
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => sheet }), flush() {} },
    MailApp: { getRemainingDailyQuota: () => 100, sendEmail: email => sent.push(email) },
    ContentService: {
      MimeType: { JSON: "json" },
      createTextOutput: content => ({ setMimeType: () => JSON.parse(content) }),
    },
  });
  vm.runInContext(script, context);
  const envelope = {
    version: 1, leadId: crypto.randomUUID(), dedupeKey: crypto.randomUUID(), payloadHash: "a".repeat(64),
    contact: { name: "Synthetic test", company: "=SYNTHETIC", email: "test@example.invalid", message: "Local synthetic QA", website: "example.invalid" },
    context: {
      locale: "bg", offer: "assessment", pagePath: "/bg/property-developers-availability",
      attribution: { utm_source: "google", utm_content: "developer-availability" },
    },
  };
  const submit = (value = envelope, token = settings.INTAKE_TOKEN) => context.doPost({
    postData: { contents: JSON.stringify({ token, envelope: value }) },
  });
  assert.equal(submit(envelope, "wrong").error, "unauthorized");
  assert.equal(submit().durable, true);
  assert.equal(submit().duplicate, true);
  assert.equal(submit({ ...envelope, payloadHash: "b".repeat(64) }).error, "idempotency_conflict");
  assert.equal(sent.length, 0);
  assert.equal(rows.length, 2);
  assert.equal(rows[1][8], "'=SYNTHETIC");
  assert.equal(rows[1][10], envelope.contact.email);
  assert.equal(rows[1][16], "google");
  assert.equal(rows[1][19], "developer-availability");
  rows[1].length = 8;
  context.updateInquirySheet_(sheet);
  assert.equal(rows[0][16], "Source");
  assert.equal(rows[1][16], "google");
  assert.equal(rows[1][19], "developer-availability");
  assert.deepEqual(Array.from(rows[1].slice(5, 8)), ["pending", "pending", "inquiry"]);

  context.deliverInquiryEmails();
  context.deliverInquiryEmails();
  assert.equal(sent.length, 2);
  assert.equal(sent[0].to, "anastasia@eryze.com");
  assert.match(sent[0].body, /utm_content=developer-availability/);
  assert.match(sent[0].body, new RegExp(envelope.leadId));
  assert.equal(sent[1].to, envelope.contact.email);
  assert.ok(sent[1].body.includes(bookingUrl));
  assert.match(sent[1].body, /До два работни дни/);

  rows[1][0] = new Date(Date.now() - 91 * 86400000);
  const converted = [...rows[1]];
  converted[7] = "project";
  rows.push(converted);
  context.pruneUnconvertedInquiries();
  assert.equal(rows.length, 2);
  assert.equal(rows[1][7], "project");
});
