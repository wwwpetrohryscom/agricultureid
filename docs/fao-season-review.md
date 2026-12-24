# FAO season review, 23 December 2026

The [FAO export by country, crop and activity](https://data.apps.fao.org/catalog/dataset/crop-calendar-by-country-crop-and-activity) groups dates by operation. Multiple plantings can lead to one published harvest interval. The dated export has 13,394 rows. Its SHA-256 digest matches the original value recorded in `data/calendars/fao.ts`. Preserve the source snapshot. The application adds a reviewed overlay in `data/calendars/session-review.ts` before building the calendars, interactive data files and comparison tables.

## Evidence and decision

For each FAO record with one missing operation, recover the original crop label, crop ID and agroecological zone from the activity export. Fetch the [FAO season records](https://api-cropcalendar.apps.fao.org/api/v1/cropCalendar?countries=CL&crops=0356&language=en) using the country and crop codes in the review. Compare the source update date, crop ID and label, zone ID and name. The review normalizes punctuation, case, zone/area wording, savannah spelling and the Guinea/Guinean label for CIV001. Mozambique R1 through R10 use the numeric zone IDs padded to three digits. A zone code alone is insufficient.

1. Match both endpoints of the known operation in a single FAO session. Disregard the order of the lists and season numbering.
2. Require one distinct paired result, with valid endpoints. A February 29 closing date becomes February 28 in the 365-day display year. Check that the entire candidate period is contained in the dates for that operation in the aggregate export for the same zone and crop.
3. Preserve the existing window, record ID and source vintage. The review date records the additional check. It conveys no change to the original observation date.
4. Keep ambiguous or absent values open. Do not copy a neighbouring season, infer a crop duration or assign zero overlap to an unknown interval.

## Decisions for 284 records

| Outcome                 | Records |
| ----------------------- | ------: |
| Paired harvest dates    |     168 |
| Paired planting dates   |      64 |
| Zone name mismatch      |      22 |
| No matching period      |      10 |
| Incomplete endpoints    |       8 |
| Competing periods       |       7 |
| Outside published dates |       5 |

Of the 52 outstanding records, 31 lack harvest dates and 21 lack planting dates. Every reviewed table row links to the corresponding FAO evidence. An HTTP 200 can still conceal an empty result. Check the actual session data for each crop and zone. When the crop filter omits a reviewed entry, use the verified country response and show the crop ID beside the link. The exceptions on this review date were BD-0311, ST-0113. The API can change after review. Revalidate the overlay and all dependent study text when refreshing the source. Run the supply, season comparison and harvest explorer tests against the revised snapshot.

## Daily coverage

The supply calendar combines the union of harvest days across selected zones within each country, then counts countries per day. Coverage counts all dates with one or more countries. Overlap is the subset with two or more. Excluded and missing records remain visible in the source download. The harvest availability explorer asks a different question about a single local record covering a specified interval. Neither calculation estimates quantities, prices, stocks or shipping readiness.

## National cross-check on 24 December 2026

All 52 open fields (31 harvest and 21 planting) were checked against national or local material for 15 countries. See the per-record links and findings in [national-review.ts](../data/calendars/national-review.ts) and the calendar row for each FAO ID. PDF links count pages from the first sheet. These are contextual sources, including government statistics, extension guidance, academic work and a township report. They differ in date, level of detail and authority.

A usable replacement needs the same crop and form, activity, growing area, season and defensible endpoints. Of the 22 geographic discrepancies, the Cameroonian, Rwandan and Zambian records were also compared by place name. An apparent match for Zambian cucumber still relies on assigning a different zone code. Neither that substitution nor the translated name of zone IV in São Tomé and Príncipe establishes identity. Other open cases include ten absent periods, eight incomplete or invalid dates, seven competing periods and five disagreements with the activity export.

No fields were filled. A maturity interval after sprouting, monthly totals or a single village observation cannot establish an exact zone calendar. Missing planting does not invalidate a known harvest and vice versa. A new review should retain the FAO record ID, both geographic labels and the source page for any proposed correction.
