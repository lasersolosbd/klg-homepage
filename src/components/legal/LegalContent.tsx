// Shared legal text for every Kind Logic Group site (report site and homepage).
// Keep this file identical in both repos so the Terms and Privacy Policy never drift apart.
// Last reviewed: December 30, 2026.

export const LEGAL_COMPANY = "Kind Logic Group LLC";
export const LEGAL_BRAND = "Kind Logic Group";
export const LEGAL_EMAIL = "info@kindlogicgroup.com";
export const LEGAL_ADDRESS = "1500 N. Grant Street, #6019, Denver, CO 80203";
export const LEGAL_UPDATED_LABEL = "December 30, 2026";

const email = <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>;

export function TermsContent() {
  return (
    <>
      <p>
        These terms apply when you use any {LEGAL_BRAND} website (including kindlogicgroup.com,
        report.kindlogicgroup.com, pay.kindlogicgroup.com and portal.kindlogicgroup.com), request a
        report, buy a service, use our client portal or join our text messages. {LEGAL_BRAND} is{" "}
        {LEGAL_COMPANY}, a Colorado limited liability company (&ldquo;we,&rdquo; &ldquo;us&rdquo;).
        By using our sites or services you agree to these terms. Please also read our{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>

      <h2>Who can use our services</h2>
      <p>
        Our services are for organizations, mainly nonprofits. You must be at least 18 and
        authorized to act for the organization you name.
      </p>

      <h2>What we offer</h2>
      <ul>
        <li>
          <strong>AI visibility report (no cost):</strong> a one-time report on what AI assistants
          say about your organization. No payment or card is needed.
        </li>
        <li>
          <strong>AI visibility service:</strong> ongoing checks of what AI assistants and search
          say about your organization, with a report and a short list of fixes.
        </li>
        <li>
          <strong>AskReady:</strong> a weekly search for grants that fit your organization, with a
          short summary of each one.
        </li>
        <li>
          <strong>RapportRadar, Deep Dossier and DonorSpotlight:</strong> donor research tools that
          work with contact lists you give us or with public information about likely supporters.
        </li>
        <li>
          <strong>AI policy course and consulting:</strong> guided help writing your
          organization&apos;s AI use policy, and advice on using AI.
        </li>
      </ul>
      <p>
        Some of these are in a pilot or not yet for sale. Our pricing page and order pages show
        what you can buy today and what it costs.
      </p>

      <h2>Prices and automatic monthly billing</h2>
      <ul>
        <li>
          <strong>Current prices:</strong> the AI visibility service is $579 per month for your
          first location and $49 per month for each additional location. AskReady is $199 per
          month. Anything else is priced in writing before any work starts.
        </li>
        <li>
          <strong>Automatic renewal:</strong> monthly services renew automatically every month, on
          the same day of the month as your first payment, and we charge the payment method you
          gave us until you cancel. If a service has a one-time setup fee, it is shown before you pay.
        </li>
        <li>
          <strong>Price changes:</strong> we will email you at least 30 days before a new price
          applies to you. You can cancel before then.
        </li>
        <li>
          <strong>Taxes:</strong> if a tax applies, it is shown at checkout.
        </li>
        <li>
          <strong>Failed payments:</strong> if a payment fails, we may try again over the
          following days. If it still can&apos;t be collected after 14 days, we may pause or end
          the service.
        </li>
      </ul>

      <h2>How to cancel</h2>
      <p>
        You can cancel any time by emailing {email} from the email address on your account, or
        with the cancel option in your client portal once it is available there. We will confirm
        by email within two business days. Your service continues until the end of the month you
        already paid for, and you will not be charged again.
      </p>

      <h2>Refunds</h2>
      <p>
        Monthly fees are not refunded for part of a month, except where the law requires it. If we
        charge you by mistake, we will refund that charge. Questions about a charge? Email {email}.
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Give us accurate information and keep it up to date.</li>
        <li>Only request reports or services for an organization you are authorized to represent.</li>
        <li>Keep your portal sign-in links private. Each link works once.</li>
        <li>Do not misuse our sites, try to break them, or use them for anything unlawful.</li>
      </ul>

      <h2>Contact and donor information you give us</h2>
      <p>
        For RapportRadar, Deep Dossier and DonorSpotlight, you may give us names and contact details
        of your supporters or prospects. When you do:
      </p>
      <ul>
        <li>You confirm you have the right to share that information with us for this purpose.</li>
        <li>
          Do not send gift amounts, wealth ratings, Social Security numbers, birth dates, payment
          details, health, religion, political views, sexual orientation, immigration status, or
          free-text notes. We reject files that contain them.
        </li>
        <li>
          We use it only to provide the service to you. We do not sell it, and we do not contact
          those people ourselves.
        </li>
        <li>
          We use carefully chosen service providers, including a data-matching provider and AI
          providers, to do the work. They may use it only to do that work for us.
        </li>
        <li>
          We delete it on the schedule in our <a href="/privacy">Privacy Policy</a>, or sooner if
          you ask.
        </li>
        <li>
          If we sign a separate data agreement with your organization, that agreement controls
          where it differs from these terms.
        </li>
      </ul>

      <h2>AI results and advice</h2>
      <p>
        Our reports and tools use AI and public information. AI answers change often and can be
        wrong, so please review what we give you before you rely on it. We do not guarantee any
        ranking, mention, grant or gift. Grant details come from funders and public sources;
        confirm deadlines and rules with the funder. Nothing we provide, including the AI policy
        course, is legal, tax or financial advice. Have your own attorney review your final policy.
      </p>

      <h2>Ownership</h2>
      <p>
        Your organization&apos;s information stays yours. Our tools, software and report designs
        stay ours. You may use the reports, summaries and policy materials we give you inside your
        organization and with your board, staff and advisors.
      </p>

      <h2>Text message (SMS) program terms</h2>
      <ul>
        <li>
          <strong>Program:</strong> {LEGAL_COMPANY} ({LEGAL_BRAND}) sends text messages only to people
          who check a consent box on one of our forms. Informational (customer care) messages cover your report, account, payments
          and requests you made, such as a report-ready notice, a link to view your report,
          scheduling and reminders for a call with us, and replies after you call or write to us.
          Promotional (marketing) messages, which have their own separate box, are occasional offers
          and news about our services for nonprofits.
        </li>
        <li>
          <strong>Consent is optional</strong> and is not a condition of getting a report, buying
          anything or contacting us.
        </li>
        <li>
          <strong>Frequency:</strong> message frequency varies.
        </li>
        <li>
          <strong>Cost:</strong> message and data rates may apply.
        </li>
        <li>
          <strong>Opt out:</strong> reply STOP at any time. We will send one message confirming you
          are unsubscribed and then no more.
        </li>
        <li>
          <strong>Help:</strong> reply HELP, or email {email}.
        </li>
        <li>
          <strong>Rejoin:</strong> check a consent box on our form again, or reply START.
        </li>
        <li>
          <strong>Age:</strong> you must be 18 or older to join.
        </li>
        <li>
          <strong>Carriers</strong> are not liable for delayed or undelivered messages.
        </li>
        <li>
          <strong>Privacy:</strong> no mobile information will be shared, sold or conveyed to third
          parties or affiliates for marketing or promotional purposes. See our{" "}
          <a href="/privacy">Privacy Policy</a>.
        </li>
      </ul>

      <h2>Email</h2>
      <p>
        We send service emails about your report, account and payments. Marketing emails always
        have an unsubscribe link, and we honor it within 10 business days.
      </p>

      <h2>Disclaimers and limits on liability</h2>
      <p>
        Our sites and services are provided &ldquo;as is.&rdquo; To the fullest extent the law
        allows, we are not liable for indirect or consequential losses, and our total liability for
        any claim is limited to the amount you paid us in the 12 months before the claim.
      </p>

      <h2>Governing law</h2>
      <p>
        Colorado law governs these terms. Any dispute will be handled in the state or federal
        courts located in Denver, Colorado.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms and will change the date at the top when we do. If a change
        affects what you pay or how you cancel, we will email paying clients at least 30 days
        before it applies.
      </p>

      <h2>Contact us</h2>
      <p>
        {LEGAL_COMPANY}
        <br />
        {LEGAL_ADDRESS}
        <br />
        {email}
      </p>
    </>
  );
}

export function PrivacyContent() {
  return (
    <>
      <p>
        This policy explains what information {LEGAL_COMPANY} (&ldquo;{LEGAL_BRAND},&rdquo;
        &ldquo;we,&rdquo; &ldquo;us&rdquo;) collects, how we use it, who helps us handle it, how
        long we keep it, and the choices you have. It covers all of our websites (including
        kindlogicgroup.com, report.kindlogicgroup.com, pay.kindlogicgroup.com and
        portal.kindlogicgroup.com), our forms, our checkout, our client portal and our services.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>What you give us on our forms:</strong> your name, work email, mobile number (if
          you give it), organization name, website, city and locations, any message you write, and
          your text message consent choices with the date and time you made them.
        </li>
        <li>
          <strong>When you buy:</strong> what you bought and your billing contact details. Card
          payments are handled by Stripe through our checkout provider. We do not see or store your
          full card number.
        </li>
        <li>
          <strong>Client portal:</strong> the email addresses of people who sign in for your
          organization, which tools each person can use, and the choices you make in the portal.
        </li>
        <li>
          <strong>Information about your organization:</strong> public pages of your website,
          answers AI assistants give about your organization, and public records such as IRS
          filings, Form 990s, Charity Navigator and Google Business Profile listings.
        </li>
        <li>
          <strong>Contact lists you give us</strong> for our donor tools (see below).
        </li>
        <li>
          <strong>Technical information:</strong> basic details such as browser type, pages
          visited and IP address, used to run and protect our sites. Our client portal uses
          cookies only to keep you signed in. We do not use advertising tracking pixels today; if
          we add them, we will update this policy first.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To create your reports and provide the services you ask for or buy.</li>
        <li>To bill you and keep business and tax records.</li>
        <li>To contact you about your report, account and requests.</li>
        <li>To send marketing emails or texts only if you agreed to them.</li>
        <li>To keep our sites secure and improve our services.</li>
      </ul>
      <p>We do not sell personal information, and we do not share it for other companies&apos; advertising.</p>

      <h2>Text messages (SMS)</h2>
      <p>
        We collect your mobile number and text message consent only when you give your number and
        check a consent box on one of our forms. Consent is optional and is not a condition of
        purchase. Message frequency varies. Message and data rates may apply. Reply STOP at any
        time to opt out, or HELP for help.
      </p>
      <p>
        By opting in to receive text messages from {LEGAL_COMPANY}, you agree to receive customer
        care messages, promotional messages, or both, depending on the boxes you check.
      </p>
      <p>If you agree to informational (customer care) texts, we may send you:</p>
      <ul>
        <li>Scheduling and reminders for a call with us</li>
        <li>Updates on your report, account and payments, such as a report-ready notice</li>
        <li>Replies to your questions, including after you call or write to us</li>
      </ul>
      <p>
        If you also check the separate promotional (marketing) box, we may send occasional offers
        and news about our services for nonprofits.
      </p>
      <p>
        No mobile information will be shared, sold or conveyed to third parties or affiliates for
        marketing or promotional purposes. Information sharing with subcontractors in support services, such as
        customer service and message delivery, is permitted. All other categories above exclude
        text messaging originator opt-in data and consent; this information will not be shared
        with any third parties.
      </p>

      <h2>Contact lists you give us for donor tools</h2>
      <p>
        When a client organization gives us names and contact details of its supporters or
        prospects for RapportRadar, Deep Dossier or DonorSpotlight, we handle that information on
        the client&apos;s behalf and only to provide the service to that client. We do not sell
        it, we do not contact those people ourselves, and we do not use it for anyone else. We
        match it with public and commercially available information through a data-matching
        provider, and AI providers help us write summaries and draft messages for the client to
        review. If you are on a list a client gave us and want to know more, contact that
        organization or email us.
      </p>

      <h2>Who helps us handle information</h2>
      <p>
        We use service providers who may handle information only to do work for us. Today they
        are:
      </p>
      <ul>
        <li>GoHighLevel (our customer records, forms, checkout, email and text delivery) and Mailgun (email delivery)</li>
        <li>Stripe (card payments)</li>
        <li>Supabase (our database and portal sign-in), Vercel (website hosting) and n8n (automation)</li>
        <li>Google (sign-in emails and business tools) and Airtable (internal records)</li>
        <li>
          AI providers that answer the questions in your report or help write summaries: OpenAI,
          Anthropic, Google (Gemini), xAI (Grok) and Perplexity
        </li>
        <li>Data providers we look up public information through: DataForSEO, Google Places and Charity Navigator</li>
        <li>Nyne.ai (matching contact lists for our donor tools)</li>
      </ul>
      <p>We may also share information if the law requires it, or to protect people&apos;s safety or our rights.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li>
          <strong>No-cost report requests</strong> that don&apos;t become clients: up to 24 months
          after our last contact, then deleted.
        </li>
        <li>
          <strong>Clients:</strong> while your account is active. Billing and tax records are kept
          for 7 years after the last payment, as the law expects.
        </li>
        <li>
          <strong>Text message consent records:</strong> 5 years after you opt in or out, so we can
          show what you agreed to.
        </li>
        <li>
          <strong>Contact lists for donor tools:</strong> deleted within 24 hours after we finish
          processing them, unless the client chooses to keep results for 30, 45 or 60 days. Clients
          get a warning before deletion and can delete sooner at any time.
        </li>
      </ul>

      <h2>Your choices and rights</h2>
      <ul>
        <li>Reply STOP to any text to stop texts.</li>
        <li>Use the unsubscribe link in any marketing email.</li>
        <li>
          Email {email} to see, correct or delete your information. We answer within 45 days.
          Depending on where you live, state law may give you more rights, and we will honor them.
        </li>
      </ul>

      <h2>Security</h2>
      <p>
        We protect information with encrypted connections, limited access and sign-in controls.
        No system is perfectly secure, so please tell us at {email} if you notice anything wrong.
      </p>

      <h2>Children</h2>
      <p>
        Our services are for organizations and are not directed to children under 13. You must be
        18 or older to join our text messages.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We will update the date at the top when this policy changes. If a change affects how we
        use information we already hold, we will tell clients by email first.
      </p>

      <h2>Contact us</h2>
      <p>
        {LEGAL_COMPANY}
        <br />
        {LEGAL_ADDRESS}
        <br />
        {email}
      </p>
    </>
  );
}
