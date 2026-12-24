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

## Zone directory reconciliation on 24 December 2026

Rechecked all 22 geographic discrepancies against the FAO Crop Calendar [country zone directories and crop sessions](https://api-cropcalendar.apps.fao.org/) in English and French. The calendar exposes the source name, both translations and the outcome of an independent lookup by geography. Record IDs and all calendar dates stay unchanged.

In São Tomé and Príncipe the French name West-Bas and Lemba district resolve the translation of zone 004. The sweetcorn planting for the December harvest would start in September and cross New Year. The activity table instead spans February 15 to August 1. The location is identified and the planting interval remains unresolved.

For 21 records across 11 other zone codes we compared country, crop ID, both ends of the known operation and the paired period. Only ZMB004 cucumber yielded the same complete paired period by code and by place. That date range recurs in distinct regions. It cannot determine which regional identifier should apply.

The following counts compare the union of sowing dates and the union of harvest dates, independently, for every crop ID in the activity export for each disputed code. Both operations must be present and both date sets must match. These comparisons describe consistency between exports. A majority of matches cannot establish administrative identity.

| Activity code | Directory by name | Crop IDs | Same code matches | Name matches |
| ------------- | ----------------- | -------: | ----------------: | -----------: |
| CMR003        | 004               |       23 |                20 |            7 |
| CMR004        | 005               |       21 |                20 |            9 |
| CMR005        | 003               |       18 |                17 |            7 |
| ZMB001        | 004               |       46 |                39 |           16 |
| ZMB002        | 003               |       51 |                45 |           15 |
| ZMB003        | 001               |       33 |                29 |           15 |
| ZMB004        | 002               |       50 |                45 |           24 |
| RWA003        | 002               |        7 |                 1 |            0 |
| RWA004        | 003               |        9 |                 7 |            0 |
| RWA005        | 004               |       10 |                 9 |            0 |
| RWA006        | 005               |       10 |                 9 |            0 |

Of 278 zone and crop combinations, 241 match on code, 93 match by name and all 93 also match by code. The disputed mappings need an authoritative crosswalk before changing geographic labels. Review the [pinned comparisons](../data/calendars/zone-review.ts) when updating the source.

## Comparing the 11 disputed codes against every national directory entry

On 24 December 2026, the full FAO crop activity export still matched the pinned file. We rechecked English, French, Portuguese and Spanish zone lists, and the English and French session labels for Cameroon, Rwanda and Zambia. For exact date tests we used the English sessions because crop coverage differs between languages.

For each activity code and crop ID in the preceding table, compare every directory zone in the same country. Merge inclusive dates within sowing and within harvesting separately. Require both nonempty sets to match exactly for that crop. This tests 1,246 combinations across 55 possible zone mappings. The same number has the most matches for each of the 11 codes. Of 278 crops within codes, 120 match only that number, 121 also match other zones, and 37 have no complete match. No comparison matches only the similar name. RWA003 has just one full match out of seven crops.

The national checks cover [Cameroon’s map of five zones](https://www.minader.cm/wp-content/uploads/2021/12/Plaquette-CICC.pdf#page=2), [Rwanda’s irrigation plan](https://www.minagri.gov.rw/fileadmin/user_upload/Minagri/Publications/Policies_and_strategies/Rwanda_Irrigation_Master_Plan.pdf#page=44) and [Zambia’s map 2.3](https://www.zamstats.gov.zm/wp-content/uploads/2023/12/Compedium-of-Environment-Statistics-FDES-2013.pdf#page=28). They help distinguish the named places. They do not give a conversion between the activity CSV and the FAO directory. The 331 local records bearing the 11 codes retain their original labels. Keep the 21 open operations unresolved and do not infer missing dates from a nearby name.

| Activity code | Only the same number matches | Other numbers also match | No full match |
| ------------- | ---------------------------: | -----------------------: | ------------: |
| CMR003        |                           13 |                        7 |             3 |
| CMR004        |                           11 |                        9 |             1 |
| CMR005        |                            8 |                        9 |             1 |
| ZMB001        |                           15 |                       24 |             7 |
| ZMB002        |                           15 |                       30 |             6 |
| ZMB003        |                           11 |                       18 |             4 |
| ZMB004        |                           21 |                       24 |             5 |
| RWA003        |                            1 |                        0 |             6 |
| RWA004        |                            7 |                        0 |             2 |
| RWA005        |                            9 |                        0 |             1 |
| RWA006        |                            9 |                        0 |             1 |

## Review of the remaining 37 zone and crop combinations

On 24 December 2026 the full 13,394-row export matched the pinned file. For each of the 37 incomplete matches above we retrieved the [FAO API](https://api-cropcalendar.apps.fao.org/) country sessions and a separate query filtered by zone and crop. All 37 filtered responses reproduced the country response for the given number. All 36 available French responses also reproduced those intervals. The generic Rwanda bean record was absent in French.

Reproduce the check by comparing the union of sowing dates and the union of harvest dates independently across every directory zone for the same country and crop ID. Include both endpoints in a recurring non-leap year, with a February 29 end counted through February 28. Missing, invalid or empty intervals cannot independently confirm a match. See the [per-case dates and queries](../data/calendars/activity-review.ts).

| Primary issue                                  | Cases | Outcome                                                                                                                 |
| ---------------------------------------------- | ----: | ----------------------------------------------------------------------------------------------------------------------- |
| All-year flags with narrower written intervals |    18 | A full year in the export for both operations. Do not silently substitute the short seasons.                            |
| April 31 or June 31                            |     9 | Truncating to day 30 reproduced both activity sets in nine diagnostic trials. No evidence that this resolves geography. |
| Missing end month for sowing                   |     6 | Harvest dates agree for four mango and two cashew cases in Zambia. Keep sowing unknown.                                 |
| Impossible day numbers above 31                |     3 | Rwanda green bean sessions also have inconsistent flags.                                                                |
| Mixed annual flags and conflicting intervals   |     1 | Green beans in RWA003.                                                                                                  |

The five Rwanda bean combinations do not map to existing crop profiles. The other 32 checks link to 40 existing rows in 15 calendars. No new dates, crop mappings or zone aliases were accepted.
