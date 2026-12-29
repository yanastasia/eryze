import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

import { handleInquiry } from "/private/tmp/eryze-acquisition-tests/lib/acquisition/handler.js";
import { AppsScriptLeadSink } from "/private/tmp/eryze-acquisition-tests/lib/acquisition/intake.js";

const script = readFileSync(new URL("../../tools/inquiry-receiver/Code.gs", import.meta.url), "utf8");

test("Workspace receiver records once, sends two emails, and expires unconverted records", async () => {
  const rows = [["Received at", "Lead ID"]];
  const sent = [];
  const settings = {
    SPREADSHEET_ID: "synthetic-sheet", INTAKE_TOKEN: "synthetic-token",
    RETENTION_DAYS: "90",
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
  assert.equal(sent[1].replyTo, "anastasia@eryze.com");
  assert.match(sent[1].body, /кратко видео/);
  assert.doesNotMatch(sent[1].body, /https?:|разговор|запазите/i);
  assert.match(sent[1].body, /До два работни дни/);
  assert.equal(sent[0].htmlBody, undefined);
  assert.match(sent[1].htmlBody, /<html lang="bg">/);
  assert.match(sent[1].htmlBody, /Какво следва/);
  assert.match(sent[1].htmlBody, /кратко видео/);
  assert.ok(sent[1].htmlBody.includes(envelope.leadId));
  assert.ok(sent[1].body.includes(envelope.leadId));
  assert.ok(!sent[1].htmlBody.includes(envelope.contact.email));
  assert.doesNotMatch(sent[1].htmlBody, /https?:|utm_|<img|<script/i);

  rows[1][0] = new Date(Date.now() - 91 * 86400000);
  const converted = [...rows[1]];
  converted[7] = "project";
  rows.push(converted);
  context.pruneUnconvertedInquiries();
  assert.equal(rows.length, 2);
  assert.equal(rows[1][7], "project");

  // A tagged English inquiry follows the actual website handler and receiver adapter.
  // Even a stale booking setting must never appear in the confirmation.
  settings.BOOKING_URL = "https://calendar.app.google/synthetic-booking";
  const adUrl = new URL("https://eryze.com/business-websites-plan?utm_source=google&utm_medium=cpc&utm_campaign=qa-video&utm_content=plan");
  const attribution = Object.fromEntries(adUrl.searchParams);
  const prospect = "video-qa@example.invalid";
  const sink = new AppsScriptLeadSink(new URL("https://script.google.com/macros/s/synthetic/exec"), settings.INTAKE_TOKEN, async (_url, init) => {
    assert.equal(init.method, "POST");
    return Response.json(context.doPost({ postData: { contents: init.body } }));
  });
  const response = await handleInquiry(new Request(new URL("/api/inquiries", adUrl), {
    method: "POST",
    headers: { origin: adUrl.origin, "content-type": "application/json" },
    body: JSON.stringify({
      company: "Synthetic Studio", name: "Test Person", email: prospect, website: "example.invalid",
      message: "Synthetic video review QA.", contactMethod: "email", locale: "en",
      pagePath: adUrl.pathname, icpId: "business-websites", offer: "assessment", consent: "measurement",
      attribution, idempotencyKey: crypto.randomUUID(), startedAt: Date.now() - 5000,
    }),
  }), () => sink);
  assert.equal(response.status, 201);
  const receipt = await response.json();
  assert.equal(receipt.accepted, true);
  assert.equal(rows[2][1], receipt.leadId);
  assert.equal(rows[2][10], prospect);
  assert.deepEqual(Array.from(rows[2].slice(15, 20)), [adUrl.pathname, ...Object.values(attribution)]);

  context.deliverInquiryEmails();
  context.deliverInquiryEmails();
  assert.equal(sent.length, 4);
  assert.equal(sent[2].to, "anastasia@eryze.com");
  assert.equal(sent[2].replyTo, prospect);
  assert.ok(sent[2].body.includes(receipt.leadId));
  assert.ok(sent[2].body.includes(adUrl.pathname));
  for (const [key, value] of Object.entries(attribution)) {
    assert.ok(sent[2].body.includes(key + "=" + value));
  }
  assert.equal(sent[3].to, prospect);
  assert.equal(sent[3].replyTo, "anastasia@eryze.com");
  assert.match(sent[3].body, /short video/);
  assert.match(sent[3].body, /two business days/);
  assert.match(sent[3].htmlBody, /<html lang="en">/);
  assert.match(sent[3].htmlBody, /What happens next/);
  assert.match(sent[3].htmlBody, /two business days/);
  assert.ok(sent[3].htmlBody.includes(receipt.leadId));
  assert.doesNotMatch(sent[3].htmlBody, /https?:|utm_|<img|<script/i);
  assert.doesNotMatch(sent[3].body, /https?:|book|call/i);
  assert.deepEqual(Array.from(rows[2].slice(5, 7)), ["sent", "sent"]);
});
