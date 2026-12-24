import type { Metadata } from "next";
import { LegalList, LegalPage, LegalSection } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service | Trickle",
  description: "The rules for using Trickle's people-powered parcel delivery and shared rides.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Trickle terms"
      title="Terms of Service"
      updated="25 December 2026"
      intro="These terms explain how Trickle works, what senders, travelers, drivers, and riders agree to do, and how payments, handoffs, shared rides, cancellations, safety reports, and disputes are handled."
      sections={[
        { href: "#overview", label: "Overview" },
        { href: "#roles", label: "Responsibilities" },
        { href: "#parcels", label: "Parcel rules" },
        { href: "#rides", label: "Shared rides" },
        { href: "#payments", label: "Payments" },
        { href: "#cancellations", label: "Disputes" },
        { href: "#assurance", label: "Trickle Assurance" },
        { href: "#content", label: "Conduct" },
        { href: "#contact", label: "Contact" },
      ]}
    >
      <LegalSection id="overview" title="1. The Trickle service">
        <p>Trickle is a marketplace and coordination platform. We help a sender find a traveler with a compatible route and help both people coordinate a parcel handoff. We also help people who are already making a trip share empty seats with others going the same way (&ldquo;shared rides&rdquo;). Unless we expressly say otherwise, Trickle is not the carrier, sender, traveler, driver, transport operator, insurer, or owner of a parcel or vehicle.</p>
        <p>By creating an account or using Trickle, you agree to these Terms, our <a className="font-semibold text-[#e85b43] underline" href="/privacy">Privacy Policy</a>, and the rules shown in the app for the relevant parcel, travel plan, match, payment, or dispute.</p>
      </LegalSection>

      <LegalSection id="eligibility" title="2. Eligibility and accounts">
        <LegalList>
          <li>You must be at least 18 years old and legally able to enter into these Terms.</li>
          <li>You must provide accurate, current information and keep your phone number and profile details up to date.</li>
          <li>You are responsible for your device, OTPs, account activity, and keeping access credentials private.</li>
          <li>You must not create duplicate, deceptive, impersonating, or automated accounts.</li>
          <li>You must tell us promptly if you suspect unauthorized access or a safety issue.</li>
        </LegalList>
      </LegalSection>

      <LegalSection id="roles" title="3. Sender and traveler responsibilities">
        <p><strong>Senders must:</strong></p>
        <LegalList>
          <li>Describe the parcel accurately, including its contents, size, weight, value, and any handling needs.</li>
          <li>Package the parcel safely and provide correct pickup and delivery information.</li>
          <li>Not use a parcel to move prohibited, dangerous, illegal, stolen, or undeclared goods.</li>
          <li>Attend the agreed handoff or arrange an approved alternative in advance.</li>
        </LegalList>
        <p><strong>Travelers must:</strong></p>
        <LegalList>
          <li>Post accurate route, date, timing, identity, and available-space information.</li>
          <li>Thoroughly inspect the parcel before accepting it, and refuse it if anything about its contents, packaging, weight, or the sender&rsquo;s description seems unsafe, prohibited, or misrepresented.</li>
          <li>When traveling by flight, ensure the parcel is screened through the airport&rsquo;s available security scanning (e.g., X-ray/baggage screening) and any airline-required checks before carrying it, in addition to the traveler&rsquo;s own inspection.</li>
          <li>Keep an accepted parcel secure and complete the agreed handoffs.</li>
          <li>Notify the sender and Trickle promptly about delays, cancellation, loss, damage, or safety concerns.</li>
        </LegalList>
        <p>Neither party may pressure, threaten, harass, discriminate against, or bypass Trickle’s safety and payment controls.</p>
      </LegalSection>

      <LegalSection id="parcels" title="4. Parcel rules">
        <p>Parcels must comply with applicable law and any route, carrier, airport, railway, venue, or local restrictions. Prohibited or restricted items include, without limitation:</p>
        <LegalList>
          <li>Weapons, explosives, ammunition, illegal drugs, controlled substances, and stolen goods.</li>
          <li>Hazardous, flammable, radioactive, biological, toxic, or unsafe materials.</li>
          <li>Cash, negotiable instruments, payment cards, financial credentials, and sensitive documents unless expressly approved.</li>
          <li>Live animals, perishable goods, and temperature-sensitive goods unless expressly supported.</li>
          <li>Counterfeit goods, unlicensed goods, regulated goods, or anything intended to evade customs or law enforcement.</li>
          <li>Any item whose contents, value, weight, or dimensions are deliberately misrepresented.</li>
        </LegalList>
        <p>We may refuse, cancel, hold, report, or remove a parcel or match when we believe it violates these Terms, creates a safety risk, or may expose users or Trickle to legal or financial harm.</p>
        <p>Trickle does not inspect, X-ray, or verify parcel contents and relies on the sender&rsquo;s accurate declaration. If a sender nonetheless includes an illegal, prohibited, or undeclared item in a parcel, the sender alone is responsible and liable for that item and any resulting consequences &mdash; not Trickle.</p>
        <p><strong>Requests started from Thela.</strong> Thela, a street-food app run by the same company, can open Trickle from a food reel to show travellers going from that cart&rsquo;s town to yours. This only helps you find a traveler; Trickle and Thela do not buy, sell, prepare, pack or check the food, and the Thela vendor is not part of your Trickle request. Any arrangement for a traveler to buy or collect food is between you and the traveler and must follow these Terms, including the rule on perishable, temperature-sensitive and liquid goods above. A traveler may decline any request.</p>
      </LegalSection>

      <LegalSection id="rides" title="5. Shared rides (car pool and bike pool)">
        <p>Shared rides let a driver who is already making a trip in their own private car or two-wheeler offer empty seats to riders going the same way, so they can share the cost of that trip. Trickle does not provide transport, operate vehicles, employ drivers, or run a taxi or bike-taxi service.</p>
        <p><strong>Cost sharing, not commercial transport.</strong> The seat price is a contribution towards the driver&rsquo;s fuel, tolls, and running costs for a trip they were making anyway. Drivers must not run rides for profit, offer rides they would not otherwise make, or use a commercial, transport, or rented vehicle. Drivers and riders are responsible for following the laws and rules that apply where they travel, including any limits on car pooling and any local rules on two-wheeler pooling. Where pooling is not permitted, do not offer or book it.</p>
        <p><strong>Drivers must:</strong></p>
        <LegalList>
          <li>Be at least 18 and hold a valid driving licence for the vehicle, with valid registration, insurance, and pollution certificate.</li>
          <li>Keep vehicle details in the app accurate, including type, make and model, colour, and registration number, and use only that vehicle.</li>
          <li>Drive safely and lawfully, never under the influence of alcohol or drugs, and carry a helmet for a pillion rider on a two-wheeler.</li>
          <li>Not carry more riders than the seats offered or the vehicle is legally allowed to carry.</li>
        </LegalList>
        <p><strong>Riders must:</strong> be at least 18, arrive on time at the agreed point, check that the vehicle and registration number match the app before getting in, wear a seat belt or helmet, and treat the driver and other riders with respect.</p>
        <p><strong>Payment.</strong> Riders pay the agreed seat contribution directly to the driver, in cash or by UPI. Trickle does not collect, hold, or refund ride payments, and is not a party to that payment.</p>
        <p><strong>Cancellations and no-shows.</strong> Cancel in the app as early as you can. Repeated late cancellations or no-shows, by drivers or riders, may lead to warnings or restrictions on your account.</p>
        <p><strong>Safety.</strong> During a ride, the Safety Help screen lets you call emergency services (112), share your ride details with someone you trust, and alert Trickle. Report any unsafe behaviour through the app. We may suspend accounts while we review a report and will cooperate with law enforcement on lawful request. Drivers and riders remain responsible for their own conduct on the journey.</p>
      </LegalSection>

      <LegalSection id="identity" title="6. Identity and safety">
        <p>We may request identity or profile verification to protect users and improve trust. Verification does not guarantee a user’s conduct, parcel contents, or delivery outcome.</p>
        <p>Use public or otherwise appropriate handoff locations where possible. Do not share OTPs, passwords, unnecessary financial information, or sensitive identity documents in chat. Report emergencies to local emergency services first and then contact Trickle Support.</p>
        <p>Calls you start in the app, with another user or with a handover or receiver contact a sender has added, are connected through a masked number from our telephony partner, so neither side sees the other&rsquo;s real phone number. Calls may have a time limit.</p>
      </LegalSection>

      <LegalSection id="payments" title="7. Payments, refunds, and payouts">
        <p>Trickle uses PayU or another approved payment provider for physical delivery payments, refunds, and traveler payouts. Shared-ride payments are made directly between rider and driver (see Section 5). The total amount, payment status, and any applicable fee are shown before confirmation.</p>
        <LegalList>
          <li>Payment may be authorized or held until the relevant confirmation and handoff conditions are met.</li>
          <li>Traveler payout is separate from sender payment and may be delayed for verification, dispute, fraud, or safety review.</li>
          <li>Payment failures, abandoned checkouts, duplicate payments, and webhook delays may require retry or support review.</li>
          <li>Refunds follow the cancellation, delivery, and dispute rules shown in the app and may take time to appear through the original payment method.</li>
          <li>Trickle does not operate an app wallet or stored-value balance.</li>
        </LegalList>
        <p>You authorize us and our payment provider to process the transaction you confirm. Do not send payment directly to another user unless the app explicitly instructs you to do so.</p>
      </LegalSection>

      <LegalSection id="cancellations" title="8. Cancellations, delivery issues, and disputes">
        <p>Cancellation outcomes depend on the state of the request or match, who cancels, timing, payment status, and the facts available to Support. A cancellation may result in no charge, a full or partial refund, a delayed payout, or a manual review.</p>
        <p>For loss, damage, delay, no-show, suspected fraud, or a disagreement, preserve relevant evidence and contact Support promptly. We may request photos, timestamps, handoff details, chat history, payment information, or identity verification.</p>
        <p>We may place funds, accounts, matches, or payouts on hold while investigating. Decisions may consider these Terms, the app record, user reports, provider information, and applicable law.</p>
      </LegalSection>

      <LegalSection id="content" title="9. User content and conduct">
        <p>You keep ownership of content you submit, but grant Trickle a limited license to host, process, display, and share it as needed to operate the service, coordinate delivery, investigate reports, provide support, and comply with law.</p>
        <LegalList>
          <li>Do not upload content that is illegal, abusive, threatening, deceptive, discriminatory, infringing, or invasive of another person’s privacy.</li>
          <li>Do not spam, scrape, reverse engineer, probe, overload, or interfere with the service.</li>
          <li>Do not use Trickle to move prohibited goods or bypass payment, verification, moderation, or account restrictions.</li>
          <li>Do not share another person’s personal information without a lawful reason and permission.</li>
        </LegalList>
        <p>We may remove content, limit visibility, suspend an account, cancel a match, or report conduct to authorities when necessary for safety, policy enforcement, or legal compliance.</p>
      </LegalSection>

      <LegalSection id="reports" title="10. Reports, blocking, and moderation">
        <p><strong>Trickle has zero tolerance for objectionable content and abusive users.</strong> Posting or sending content that is abusive, harassing, hateful, sexually explicit, threatening, or otherwise objectionable, or behaving abusively toward other users, is prohibited and may lead to immediate removal of the content and suspension or permanent termination of the account.</p>
        <p>You can report a user, a request, a chat message, or an errand post from within the app: Report issue on any request, long-press a message and tap Report message, Report post on an errand, or Report from a user&rsquo;s profile or chat. You can also block any user from their profile, a request, a chat, or an errand post. Blocking immediately hides that user&rsquo;s profile, trips, and requests from you, ends chat between you, cancels any open request between you, and notifies the Trickle team so we can review their activity. We review reports and act on objectionable content within 24 hours, including removing the content and removing the user who provided it where appropriate.</p>
        <p>Use in-app support or reporting tools for abusive users, unsafe parcels, suspicious activity, or harmful messages. We may review relevant content and account information to investigate. We may not disclose investigation details where doing so would compromise safety, privacy, or legal obligations.</p>
        <p>Blocking or moderation may limit contact, but it cannot guarantee that a person will never encounter another person offline. Contact local emergency services for immediate danger.</p>
      </LegalSection>

      <LegalSection id="availability" title="11. Availability and third parties">
        <p>We work to keep Trickle available and accurate, but routes, users, networks, maps, payment providers, storage providers, and notification systems can fail or change. We may modify, suspend, or discontinue features with reasonable notice where practical.</p>
        <p>Third-party services have their own terms and policies. Trickle is not responsible for a third party’s independent service, content, availability, or handling of information beyond our control.</p>
        <p>We advertise Trickle on third-party platforms such as Google and Meta, and use Google&rsquo;s analytics and measurement tools in the app and Google&rsquo;s and Meta&rsquo;s on our website. What information this involves, and how to opt out, is explained in the <a className="font-semibold text-[#e85b43] underline" href="/privacy#advertising">Privacy Policy</a>.</p>
      </LegalSection>

      <LegalSection id="liability" title="12. Responsibility and limits">
        <p>To the extent permitted by law, you use Trickle at your own risk and remain responsible for your decisions, parcel contents, conduct, and compliance with law. Trickle does not guarantee that a match will be available, a user will perform, a parcel will arrive on time, or a parcel will be undamaged.</p>
        <p>Without limiting the above, and to make the allocation of responsibility clear:</p>
        <LegalList>
          <li>If a sender includes an illegal, prohibited, dangerous, or undeclared item in a parcel, the sender alone is liable for that item and its consequences, including any loss, damage, fine, seizure, or legal action that results &mdash; Trickle is not liable.</li>
          <li>If a traveler steals, misappropriates, damages, loses, or otherwise fails to safeguard a parcel entrusted to them, the traveler alone is liable for that conduct and any resulting loss &mdash; Trickle is not liable. Trickle is a coordination platform and does not take custody, control, or ownership of any parcel.</li>
          <li>For the cases above, or similar situations, Trickle will cooperate with law enforcement, courts, and regulators and provide any information we hold, in accordance with applicable law, upon a valid request. However, Trickle cannot guarantee the safety, security, recovery, or condition of any parcel or its contents. It is the sender&rsquo;s and traveler&rsquo;s own responsibility not to send or carry valuable, fragile, hazardous, or otherwise risky items through Trickle, except where an optional protection or insurance add-on is expressly offered and purchased in the app.</li>
        </LegalList>
        <p>Nothing in these Terms excludes or limits liability that cannot legally be excluded, including liability for fraud, willful misconduct, or rights that consumers cannot waive under applicable law.</p>
      </LegalSection>

      <LegalSection id="assurance" title="13. Trickle Assurance (discretionary goodwill support)">
        <p>Separately from, and without affecting, Section 12 above, Trickle may choose to offer a limited, discretionary goodwill payment &mdash; shown in the app as &ldquo;Trickle Assurance&rdquo; or similar &mdash; toward a sender&rsquo;s loss when a parcel is lost, stolen, or damaged in transit. This is a voluntary benefit, not insurance, not a warranty, and not an admission of liability or fault by Trickle.</p>
        <LegalList>
          <li>Whether to offer, approve, or pay any amount under this program is entirely at Trickle&rsquo;s discretion, decided case by case, and is not a right or entitlement you can demand or enforce.</li>
          <li>Any payment is capped at the amount shown in the app at the relevant time (which may be revised) and is not tied to, and may be lower than, the parcel&rsquo;s declared value.</li>
          <li>It does not apply to prohibited, illegal, undeclared, or misrepresented items, to losses arising from a user&rsquo;s own breach of these Terms, or where a report is not filed promptly with the evidence Support requests (e.g., handoff photos, timestamps, chat history).</li>
          <li>It is separate from, and does not replace, any optional paid protection or insurance add-on that may be offered in the app, which (where purchased) is underwritten and administered by a third-party insurer under its own policy terms.</li>
          <li>Trickle may modify, limit, suspend, or discontinue this program at any time, including after a loss has occurred but before payment, without liability for doing so.</li>
        </LegalList>
      </LegalSection>

      <LegalSection id="termination" title="14. Suspension and termination">
        <p>You may stop using Trickle and request account deletion at any time through Account Settings or Support. We may suspend or terminate access for violations, fraud, safety risks, non-payment, legal requirements, or conduct that harms users or the service.</p>
        <p>Account deletion deactivates the account and follows the retention schedule in the Privacy Policy. Payment, dispute, safety, fraud, tax, parcel, travel, and chat records may be retained for up to 30 days, or longer where a legal hold or legal requirement applies.</p>
      </LegalSection>

      <LegalSection id="changes" title="15. Changes to these Terms">
        <p>We may update these Terms as the service or legal requirements change. We will update the date above and provide additional notice for material changes where required. Continued use after the effective date means the updated Terms apply to future use.</p>
      </LegalSection>

      <LegalSection id="contact" title="16. Contact and complaints">
        <p>For questions, complaints, account deletion, safety concerns, or disputes, contact <a className="font-semibold text-[#e85b43] underline" href="mailto:support@trickle.org.in">support@trickle.org.in</a>. Include the relevant request, match, or payment reference, but never include an OTP or password.</p>
      </LegalSection>
    </LegalPage>
  );
}
