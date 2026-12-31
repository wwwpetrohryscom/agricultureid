import type { Metadata } from 'next';
import { PageIntro } from '@/components/content/PageIntro';
import { Container } from '@/components/ui/Container';
import { Prose } from '@/components/ui/Prose';
import { JsonLd } from '@/components/seo/JsonLd';
import { webPageSchema } from '@/lib/schema/jsonld';
import { pageBreadcrumbs } from '@/lib/seo/breadcrumbs';
import { buildMetadata } from '@/lib/seo/metadata';
import { SITE } from '@/lib/site';
import { CONSENT_STORAGE_KEY } from '@/lib/consent/config';

const TITLE = 'Privacy Policy';
const PATH = '/privacy';
const EFFECTIVE_DATE = '2026-12-25';

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description:
    'How AgricultureID handles privacy: necessary technologies only by default, optional WebmasterID analytics that loads only after you opt in, and how to accept, reject, or withdraw consent.',
  path: PATH,
});
metadata.other = { dateModified: EFFECTIVE_DATE };

export default function PrivacyPage() {
  return (
    <Container className="py-8 lg:py-10">
      <JsonLd
        data={webPageSchema({
          name: TITLE,
          description: 'How AgricultureID handles privacy and data.',
          path: PATH,
        })}
      />
      <PageIntro
        eyebrow="Legal"
        title="Privacy policy"
        lead="AgricultureID is a static informational website. This policy explains what data is and is not collected, and how you control optional analytics."
        crumbs={pageBreadcrumbs('Privacy', PATH)}
      />

      <Prose>
        <p className="text-sm text-ink-500">Effective date: {EFFECTIVE_DATE}</p>

        <h2>Who we are</h2>
        <p>
          This website, {SITE.name} ({SITE.domain}), is the data controller for
          the limited processing described below. You can reach us about privacy
          at <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>

        <h2>Summary</h2>
        <p>
          By default we run only the technologies strictly necessary to operate
          the site and to remember your privacy choice. We do not show
          advertising, use chat widgets, or require accounts. Optional{' '}
          <strong>WebmasterID analytics is off unless you turn it on</strong>,
          and its script is not requested until you do.
        </p>

        <h2>Consent categories</h2>
        <p>
          Privacy settings control the following categories. The library has
          separate controls on My AgricultureID.
        </p>
        <ul>
          <li>
            <strong>Necessary</strong> — always active and cannot be switched
            off. This covers core website operation and storing your privacy
            choice. It is not used to track you.
          </li>
          <li>
            <strong>Analytics (optional)</strong> — off by default; controls
            WebmasterID. It runs only after you give explicit consent, and you
            can withdraw that consent at any time.
          </li>
        </ul>

        <h2>Analytics (WebmasterID)</h2>
        <p>
          With your consent, we use WebmasterID, a third-party web analytics
          service, to understand how the site is used and improve it. Until you
          accept analytics, the WebmasterID script is not loaded, requested,
          preconnected, or initialised, and no analytics event is sent.
        </p>
        <p>
          <strong>Purpose:</strong> measuring website usage and performance to
          maintain and improve AgricultureID.
        </p>
        <p>
          <strong>Data processed:</strong> when analytics is enabled, a
          WebmasterID script runs in your browser and sends usage events (such
          as the pages you view) to WebmasterID’s servers. Because your browser
          contacts those servers directly, technical data inherent to any web
          request — including your IP address — is received by WebmasterID as
          part of delivering the request. What WebmasterID stores, for how long,
          and how it further processes that data is determined by WebmasterID
          under its own terms and privacy practices.
        </p>
        <p>
          <strong>Legal basis:</strong> your consent (GDPR Article 6(1)(a), and
          the corresponding consent requirement under the ePrivacy/PECR rules
          for storing or reading information on your device). You may withdraw
          it at any time; withdrawal does not affect processing carried out
          before you withdrew.
        </p>
        <p>
          <strong>Recipient / processor:</strong> WebmasterID, as the provider
          of the analytics service.
        </p>
        <p>
          After you opt in, WebmasterID measures page visits, interactions and
          visible active-time intervals. It uses a random browser identifier in
          localStorage (wmid:av:v1) and session state in sessionStorage
          (wmid:as:v1 and wmid:as:last:v1). Pending browser conversion delivery,
          when used, is stored as wmid_pending_conversions_v1. These are not
          advertising cookies. DNT and Global Privacy Control disable
          collection. Withdrawal immediately disables collection, clears these
          identifiers and pending delivery, and reloads the document. Historical
          measurements already received are not erased by changing this browser
          choice.
        </p>

        <h2>How to accept, reject, or change your choices</h2>
        <p>
          On your first visit a privacy banner lets you{' '}
          <em>accept analytics</em>, <em>reject analytics</em>, or{' '}
          <em>manage preferences</em>. You can reopen these choices at any time
          from the <strong>“Privacy settings”</strong> link in the footer of
          every page. Withdrawing analytics is as easy as granting it: turn
          Analytics off and save, and the tracker is prevented from running (the
          page reloads to ensure it is fully stopped). Rejecting or withdrawing
          analytics leaves the website fully functional.
        </p>

        <h2>Cookies and similar technologies</h2>
        <p>
          The site stores necessary first-party preferences on this origin,
          shared with the Journal:
        </p>
        <ul>
          <li>
            <strong>
              <code>{CONSENT_STORAGE_KEY}</code>
            </strong>{' '}
            — a browser <em>localStorage</em> entry (not a cookie), set by
            AgricultureID. Category: necessary. Purpose: to record whether you
            accepted or rejected analytics so we do not ask again on every
            visit. It contains only your choice, a version number, and the date;
            no identifier, IP address, or analytics data. Retained for up to 183
            days, after which we ask again. Choosing “Reject analytics” updates
            this entry to record your refusal (analytics stays off); to remove
            the entry entirely, use your browser’s site-data controls.
          </li>
        </ul>
        <p>
          The central loader also receives a local mirror of your choice under
          wmid:consent:v1:wm_e5zinq4tbv63jqtx, valid for up to 180 days.
          AgricultureID’s privacy settings remain the only visible consent UI.
          Consent is not copied to different domains. The centrally hosted SDK
          can receive compatible updates on a later document load, subject to
          browser caching; existing tabs do not instantly replace running code.
        </p>

        <h2 id="my-agricultureid">My AgricultureID and Recently Viewed</h2>
        <p>
          When you choose Save, your browser keeps up to 200 page titles and
          paths in <code>agricultureid_library_v1</code> in localStorage. The
          main site and Journal share the same list. Recently Viewed is off by
          default. If you turn it on, the same entry remembers your choice and
          your last 20 distinct reference pages, tools and articles. The library
          omits search terms, query parameters, URL fragments and visit times.
        </p>
        <p>
          My Crops and My Fertilizers show the corresponding saved profiles. My
          Farm Dashboard groups saved pages and displays links to available
          calendars. These views use the same local list. The comparison tool
          keeps entered prices, weights and label edits in the open page.
          Copying a comparison link includes the profile selection only.
        </p>
        <p>
          My Fields, My Farm Calendar, My Field History and My Crop Rotation use
          a separate localStorage entry, <code>agricultureid_farm_v1</code>.
          When you save a field or task, this browser records the field name,
          area, unit, chosen crop and soil, task dates, labels, completion
          status, local record IDs, crop sequences, season dates, reported
          yields and notes. These entries are separate from bookmarks and
          browsing history. Delete fields, tasks and inventory items
          individually to remove the plan. Deleting a field removes its history,
          rotation records, soil tests, seed plans, fertilizer plans and
          financial entries and keeps its tasks under General. Clearing site
          data also deletes the plan. There is no account backup.
        </p>
        <p>
          My Farm Budget Planner, My Farm Costs, My Fertilizer Plan and My Farm
          Economics save income and expense targets, actual entries, budget
          areas, currency, product rates, label percentages, prices, quantities,
          names and costs in the same farm entry. My Farm Dashboard and My Farm
          Analytics use your local records, including field boundaries and
          machine logs. Yield analytics use these areas and your recorded
          harvests. My Farm Reports loads the export software from this site and
          generates PDF and Excel files in your browser. These downloads are
          unencrypted and may include private names and financial records.
          Season notes are optional.
        </p>
        <p>
          My Seed Plan uses seed rates or plant targets, lot details, bag sizes
          and prices. My Soil Tests stores sample dates, lab methods, depths and
          results. My Farm Inventory stores products, balances, thresholds,
          movements and optional notes. These records are part of the same local
          plan. Farm-wide stock remains when you remove a field. Full reports
          may include stock history. Movement notes are optional in reports.
        </p>
        <p>
          My Harvest Tracker, My Grain Storage, My Crop Sales and My Farm Cash
          Flow store lot names, quantities, quality, locations, buyer labels,
          invoice values, receipts and cash movements in the same browser plan.
          Livestock group labels, head counts, feed analysis, stock movements,
          prices, daily feed allocations, mix recipes, expected deliveries,
          purchase quotes, production logs, measured feed intake and livestock
          budgets are stored in the same local plan and included in downloaded
          backups. Grain tests, contract references, delivery deadlines and
          profitability figures also stay in your browser plan or local exports.
          Use a buyer alias when possible. Backups and reports can include buyer
          labels and payment records. Anyone using the same browser profile can
          see the plan.
        </p>
        <p>
          My Farm Map stores field boundaries in this browser. You can draw on a
          local grid or import one GeoJSON polygon. We do not request device
          location. If you choose OpenStreetMap, your browser requests tiles
          from tile.openstreetmap.org for the visible area. This reveals the
          area viewed, your IP address and ordinary request information
          (including the site origin) to that provider. See the{' '}
          <a
            className="underline"
            href="https://osmfoundation.org/wiki/Privacy_Policy"
          >
            OpenStreetMap Foundation privacy policy
          </a>
          . Switch off the background or leave the map to stop new tile
          requests. GeoJSON and backup files contain precise coordinates.
        </p>
        <p>
          Field work, equipment, maintenance and fuel records share the farm
          entry. Deleting a field removes its boundary and unlinks its work and
          fuel records. Reports include activity details and machine names but
          omit coordinates. Keep your exports private.
        </p>
        <p>
          Backup &amp; Restore creates an unencrypted JSON file with your plan
          and saved pages. It excludes Recently Viewed and consent settings. A
          restore reads the file on this device and replaces only the groups you
          confirm. Calendar exports contain task titles, dates, status and
          optionally field names. Keep these files private. Clearing site data
          does not delete downloaded copies. If you import an ICS file into
          another service, that service receives the event details.
        </p>
        <p>
          The reference calendar loads one public file for all crops and
          regions. Filtering it happens on this device. The planner does not
          send your entries to AgricultureID. Anyone using this browser profile
          can see the plan. Avoid sensitive details on a shared device.
        </p>
        <p>
          The library works independently of analytics. Its code does not upload
          your lists or sync them across devices. Anyone using the same browser
          profile can see them. Opening a page makes a normal website request as
          described below.
        </p>
        <p>
          In <a href={'/my-agricultureid'}>My AgricultureID</a> you can remove
          one page, clear either list or turn history off and erase it. Saved
          pages remain until you remove them or your browser clears site data.
          To delete the library entry, clear saved pages and turn off history.
          Browser storage restrictions or private browsing may prevent changes
          from persisting.
        </p>
        <h2>Information you send us</h2>
        <p>
          If you contact us by email, we receive your email address and the
          contents of your message. We use this only to read and respond to your
          message and to act on any correction you report. We do not sell this
          information or use it for marketing.
        </p>

        <h2>Hosting and server logs</h2>
        <p>
          The site is served by a third-party hosting provider. Like most web
          hosts, that provider may automatically process standard technical
          information (such as IP addresses and request details) to deliver the
          site securely and reliably. This is handled under the provider’s own
          terms and privacy practices and is independent of the optional
          analytics above.
        </p>

        <h2>External links</h2>
        <p>
          Entries link to external sources such as government and research
          websites. Those sites have their own privacy policies, which we do not
          control.
        </p>

        <h2>Children</h2>
        <p>
          The site is a general-audience educational reference and is not
          directed at children, and we do not knowingly collect information from
          them.
        </p>

        <h2>Your rights</h2>
        <p>
          Depending on where you live, you may have rights over your personal
          data — including access, rectification, erasure, restriction,
          objection to processing, and data portability — and, where processing
          is based on consent, the right to withdraw that consent at any time.
          To exercise any of these, contact us at{' '}
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>

        <h2>Complaints</h2>
        <p>
          If you are in the EU/EEA or the UK, you have the right to lodge a
          complaint with your national data-protection supervisory authority (in
          the UK, the Information Commissioner’s Office). We would appreciate
          the chance to address your concern first.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          If our purposes, vendors, or material processing details change, we
          will update this policy and — where the change is material — ask for
          your analytics choice again. The date at the top reflects the current
          version.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy can be sent to{' '}
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>
      </Prose>
    </Container>
  );
}
