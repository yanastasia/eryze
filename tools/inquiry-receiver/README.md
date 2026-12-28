# Google Workspace inquiry receiver

The receiver records the inquiry in a private sheet before returning a receipt. A scheduled trigger then sends two emails. The owner copy includes the receipt ID, inquiry and consented campaign fields. The submitter copy confirms receipt, promises an initial review within two working days and links to the configured Google Calendar booking page.

## Owner setup

1. Sign into the Eryze Workspace account that should send confirmations. Create a private Google Sheet for inquiries and give access only to the people who handle them. Open Extensions → Apps Script and paste [Code.gs](Code.gs).
2. Add script properties in Project Settings. Set `SPREADSHEET_ID` to the private sheet ID, `INTAKE_TOKEN` to a unique long random secret, and `BOOKING_URL` to the public 15-minute Google appointment link. Open that link signed out to check the title, duration, timezone and availability. Set `RETENTION_DAYS` to `90` once the 90-day retention and mailbox cleanup have been reviewed.
3. Run `setupInquiryReceiver` once and authorize the sheet and send-only MailApp access. The trigger runs as the account that installed it. Deploy the script as a web app that executes as that account and is reachable by the website without a Google sign-in. The endpoint checks its shared secret on every submission. Use the published `/exec` URL. If Workspace policy disables the required web app access, an administrator needs to approve another supported intake route.
4. In the website’s own Cloudflare deployment, set the server-only `LEAD_INTAKE_URL` to that `/exec` URL and `LEAD_INTAKE_TOKEN` to the same secret. Set `LEAD_INTAKE_VERIFIED=true` once the owner approves the privacy notice and setup for the controlled launch test. If you also want the booking link on the site, set `BOOKING_URL` and `BOOKING_VERIFIED=true` there. [Apps Script web apps](https://developers.google.com/apps-script/guides/web) · [Google Calendar booking-page links](https://support.google.com/calendar/answer/10733297)
5. Deploy the website release branch through the founder’s normal Cloudflare release process. Check `/bg/business-websites`, `/bg/property-developers`, and `/bg/privacy` on the live domain before submitting any form.
6. Open [the receipts endpoint](https://eryze.com/api/inquiries). It should show `{"receiptProtocol":2}` before the next form test. This check does not create an inquiry.
7. In a fresh browser session, open one final ad URL with UTM fields and allow measurement. Submit a synthetic inquiry using a test address you control. Match the site’s receipt to the sheet and the owner email. Check the four UTM fields and the actual variant path. Check the confirmation arrives at the test address and opens the right calendar page. Tag the record as a test and exclude it from reporting. Leave customer ads paused until these checks pass.

## Update an existing receiver

Paste the updated `Code.gs`, save, and run `setupInquiryReceiver` again. It adds readable contact and source columns to the existing sheet, backfills saved inquiries and preserves their receipt IDs and delivery status. In **Deploy → Manage deployments**, edit the existing web app and select **New version**. Keeping the existing deployment preserves its `/exec` URL.

## Delivery and retention

- Expect the next scheduled run to attempt the confirmation and owner copy. Provider quotas or trigger delays can add time. A missing or unrecognized booking link holds confirmations pending and still allows owner notifications.
- The script records email statuses. `sending` or `needs_review` requires checking the mail record before manually changing the cell back to `pending`. This avoids sending another acknowledgment when receipt is uncertain. The two delivery columns are independent.
- Mark converted rows `project` in Lifecycle and apply the separate project retention rules. The daily trigger removes expired rows still marked `inquiry`. Apply the same policy to copies in the receiving inbox and any exports or Workspace retention settings. The script does not read or delete Gmail messages. [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) · [Installable triggers](https://developers.google.com/apps-script/guides/triggers/installable)
