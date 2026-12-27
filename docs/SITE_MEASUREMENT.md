# Eryze site measurement

Google Analytics is optional and disabled in the default release. With an active configuration, the website asks for fresh permission across both languages. It loads the Google tag only after that permission. Switching to necessary-only stops the tag for the property. Advertising consent and personalization stay off. The inquiry receiver remains the source of truth for all accepted inquiries.

## Enable after reviewing the privacy copy

1. In [Google Analytics](https://analytics.google.com/), look for an existing property and web stream for `eryze.com`. If there is none, create one in the Eryze Workspace account. Copy its public `G-` Measurement ID from **Admin → Data streams → Web**.
2. Turn off Enhanced Measurement for this stream. The site sends page views and the chosen events itself. Leave Google Signals and ad personalization off. Enable email redaction as a second check and use the two-month event-data retention setting. Review the revised conditional Google Analytics paragraph in the bilingual privacy notice before enabling the tag. [GA4 manual page views](https://developers.google.com/analytics/devguides/collection/ga4/views) · [Data redaction](https://support.google.com/analytics/answer/13544947) · [Retention](https://support.google.com/analytics/answer/7667196)
3. Set `GA4_MEASUREMENT_ID` to the public stream ID and `GA4_ENABLED` to `true` on the website Worker. Both settings are runtime variables. Keep this separate from the receipt hotfix. To disable collection, turn off `GA4_ENABLED`.
4. Use a new browser session. Decline measurement and verify the Google tag is absent. Allow it and navigate from the homepage to a portfolio page and then an ad landing page. Verify one `page_view` per navigation in Realtime or DebugView. Complete one labeled test inquiry and verify one `generate_lead` after acceptance. Verify the booking link produces only `booking_click`. Decline again and verify that subsequent site actions produce no analytics requests.

## What to look at weekly

| Question | Measure | Where |
| --- | --- | --- |
| What brings people to Eryze? | Visits by source and medium, top landing pages, mobile versus desktop | GA4 traffic acquisition and landing page reports |
| Where do people take action? | CTA clicks, inquiry starts and accepted leads by landing page | GA4 reports or an exploration |
| Which ad message sends relevant leads? | Consented source and variant, accepted inquiries, qualified inquiries per ad click | Receiver Sheet joined by UTM content to Google Ads clicks |
| Who actually books? | Confirmed Calendar bookings and attended calls | Google Calendar and the sales tracker |

Mark `generate_lead` as the site key event. Keep booking and call clicks as intent signals. Count confirmed bookings in Calendar. Use the receiver Sheet for total inquiries when analytics consent is absent or blocked. Keep the form text, contact details and receipt IDs out of GA4. Site page paths and bounded campaign labels are sent without the raw query string or search term.
