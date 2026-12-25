import JsonLd from "@/components/JsonLd";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { pageMeta, pageSchema } from "@/lib/meta";
import Link from "next/link";
import site from "@/data/site.json";

const page = {
  title: "Privacy Policy",
  description: `How ${site.name} handles your data: quiz results, messages, Google Analytics cookies, your choices and how to have data deleted.`,
  path: "/privacy-policy/",
};

export const metadata = pageMeta(page);

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    heading: "Who we are",
    body: (
      <>
        <p>{site.name} ({site.domain}) is run by <a href={site.runByUrl} rel="noopener">{site.runBy}</a>. In this policy, “we”, “us” and “our” mean {site.runBy} as the operator of {site.name}. We decide how the data described here is used, which makes us responsible for it.</p>
        <p>If you have any question about your privacy, write to {mail} or use our <Link href="/contact">contact page</Link>.</p>
      </>
    ),
  },
  {
    id: "summary",
    heading: "The short version",
    body: (
      <ul>
        <li>You can use every quiz, test and game without an account, and we never ask for your name to show you a result.</li>
        <li>When you finish a quiz, we save your result under a random link. We don’t save your separate answers, your name or your email with it.</li>
        <li>We use Google Tag Manager on the live website. Google Analytics cookies load only if you accept them. If you reject analytics cookies, those cookies are not set.</li>
        <li>We don’t show ads, and we don’t sell your personal information.</li>
        <li>You can ask us to delete a result or a message at any time.</li>
      </ul>
    ),
  },
  {
    id: "what-we-collect",
    heading: "What we collect and why",
    body: (
      <>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Table: what we collect">
          <table className="table">
            <thead><tr><th scope="col">Data</th><th scope="col">What it includes</th><th scope="col">Why we use it</th></tr></thead>
            <tbody>
              <tr><th scope="row">Quiz and test results</th><td>Which quiz or game you played, whether you chose the quick or full version, your result or scores, the look of your character if you made one, the date and time, and a random result ID.</td><td>To show you your result, give you a link to share it and show how common each result is.</td></tr>
              <tr><th scope="row">Daily question answers</th><td>Your choice is added to a running count. We don’t keep it with anything that identifies you.</td><td>To show how other players answered.</td></tr>
              <tr><th scope="row">Messages you send us</th><td>Your name, email address, message and the time you sent it.</td><td>To answer you and handle your request, such as deleting a result.</td></tr>
              <tr><th scope="row">Technical data</th><td>Your IP address, which our server receives on every visit, as every website does.</td><td>To stop spam and abuse. Our app keeps it in memory for about a minute and doesn’t save it.</td></tr>
              <tr><th scope="row">Tag and analytics data</th><td>Pages you view, approximate location, device and browser type, how you arrived and how long you stay, collected by Google Tag Manager and, with your consent, Google Analytics.</td><td>To understand which quizzes people enjoy and improve the website.</td></tr>
            </tbody>
          </table>
        </div>
        <p>We don’t ask for, and don’t want, sensitive information such as health details. Please don’t include it in messages.</p>
      </>
    ),
  },
  {
    id: "on-your-device",
    heading: "What stays on your device",
    body: (
      <>
        <p>Some features work by saving small pieces of information in your browser’s local storage. This stays on your device and is not sent to us unless you finish a quiz, send a message or share a link. It includes:</p>
        <ul>
          <li>the character you made, if you made one;</li>
          <li>the list of results on your <Link href="/my-profile">profile</Link>;</li>
          <li>unfinished answers for tests you started, kept separately for quick and full versions;</li>
          <li>your place in Personality Quest and your daily question streak;</li>
          <li>your cookie choice, so we don’t ask again on every page.</li>
        </ul>
        <p>You can clear your profile on the My profile page, or remove everything by clearing this website’s data in your browser settings.</p>
      </>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies and Google Analytics",
    body: (
      <>
        <p>We use Google Tag Manager, a service from Google, on the live website to manage tags. Google Analytics 4 loads only after you click Accept on our cookie banner. Until then, and if you click Reject, no Google Analytics cookies are set.</p>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Table: cookies">
          <table className="table">
            <thead><tr><th scope="col">Cookie</th><th scope="col">Set by</th><th scope="col">Purpose</th><th scope="col">How long it lasts</th></tr></thead>
            <tbody>
              <tr><th scope="row">_ga</th><td>Google Analytics</td><td>Tells visits apart so they can be counted</td><td>Up to 2 years</td></tr>
              <tr><th scope="row">_ga_&lt;ID&gt;</th><td>Google Analytics</td><td>Keeps track of the current visit</td><td>Up to 2 years</td></tr>
            </tbody>
          </table>
        </div>
        <p>We have switched off Google’s advertising features, Google signals and ad personalisation for this website. We don’t use analytics data to identify you, and we don’t combine it with your quiz results or messages.</p>
        <p><strong>Changing your mind:</strong> use the “Cookie settings” link at the bottom of every page. If you withdraw consent, we stop analytics and remove its cookies from this website. You can also block cookies in your browser or install Google’s <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">Analytics opt-out add-on</a>. Learn how Google uses data in <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">How Google uses information from sites that use its services</a> and the <a href="https://policies.google.com/privacy" rel="noopener">Google Privacy Policy</a>.</p>
      </>
    ),
  },
  {
    id: "shared-links",
    heading: "Shared results and compare links",
    body: (
      <>
        <p>Each result has its own random link. Anyone who has the link can open the result, so share it only with people you want to see it. We ask search engines not to list result, profile and compare pages.</p>
        <p>A compare link or save link holds the links to your results, and the name you typed if you added one. Anyone you send it to can see those results.</p>
      </>
    ),
  },
  {
    id: "legal-bases",
    heading: "Legal bases for using your data",
    body: (
      <>
        <p>If you are in the European Economic Area, the United Kingdom or another place with similar laws, we rely on these legal bases:</p>
        <ul>
          <li><strong>Consent</strong> for Google Analytics cookies. You can withdraw it at any time.</li>
          <li><strong>Legitimate interests</strong> for Google Tag Manager, which helps us run measurement tags on the live website.</li>
          <li><strong>Legitimate interests</strong> for saving results so the website works, preventing spam and keeping the service secure.</li>
          <li><strong>Taking steps at your request</strong> when you write to us and we answer.</li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    heading: "Who we share data with",
    body: (
      <>
        <p>We don’t sell, rent or trade your personal information. We share data only with service providers that help us run the website:</p>
        <ul>
          <li><strong>Our hosting provider</strong>, which stores the website and its data on our behalf and may keep standard technical logs, such as IP addresses, for security.</li>
          <li><strong>Google</strong>, for Google Tag Manager on the live website, and for Google Analytics only if you accept analytics cookies.</li>
        </ul>
        <p>We may also share information if the law requires it, or to protect the website, our visitors or others from fraud or abuse.</p>
        <p>Google may process analytics data in other countries, including the United States. Google states that it uses legal safeguards for these transfers, such as standard contractual clauses.</p>
      </>
    ),
  },
  {
    id: "retention",
    heading: "How long we keep data",
    body: (
      <ul>
        <li><strong>Results</strong> are kept so that your link keeps working, until you ask us to delete them.</li>
        <li><strong>Messages</strong> are kept only as long as we need them to answer you, and no longer than 12 months.</li>
        <li><strong>IP addresses</strong> used for spam protection are held in memory for about a minute and not saved by our app.</li>
        <li><strong>Analytics data</strong> is kept by Google Analytics for the shortest period it offers, 2 months, and then deleted.</li>
      </ul>
    ),
  },
  {
    id: "your-rights",
    heading: "Your rights and choices",
    body: (
      <>
        <p>Depending on where you live, you may have the right to:</p>
        <ul>
          <li>ask what personal information we hold about you and get a copy;</li>
          <li>ask us to correct or delete it;</li>
          <li>object to, or ask us to limit, how we use it;</li>
          <li>withdraw your consent to analytics cookies at any time;</li>
          <li>complain to your local data protection authority.</li>
        </ul>
        <p><strong>United States residents:</strong> some state laws, such as California’s, give you rights to know, delete and correct your personal information, and to opt out of its sale or sharing for targeted advertising. We don’t sell personal information and don’t share it for targeted advertising. We will not treat you differently for using your rights.</p>
        <p>To use any of these rights, email {mail}. To delete a result, include its link so we can find it, because results aren’t stored with your name. We will reply within one month.</p>
      </>
    ),
  },
  {
    id: "children",
    heading: "Children",
    body: (
      <>
        <p>{site.name} is a general-audience website and is not directed at children under 13. We don’t knowingly collect personal information from children under 13. Younger visitors should use the website with a parent or guardian, and should not send us messages or accept analytics cookies.</p>
        <p>If you believe a child under 13 has sent us personal information, email {mail} and we will delete it.</p>
      </>
    ),
  },
  {
    id: "security",
    heading: "Security",
    body: <p>The website uses HTTPS, result links use long random IDs, and we collect as little information as we can. No website can promise perfect security, but we work to protect the information we hold and fix problems quickly.</p>,
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    body: <p>If we change how we use data, we will update this page and the date at the top. If a change is significant, such as adding a new service that uses your data, we will say so clearly on this page and ask for your consent again where the law requires it.</p>,
  },
  {
    id: "contact",
    heading: "Contact us",
    body: <p>Questions or requests about privacy: email {mail}, or use our <Link href="/contact">contact page</Link>. {site.name} is run by {site.runBy}.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={pageSchema("WebPage", page)} />
      <LegalPage
        title="Privacy policy"
        crumb="Privacy policy"
        path={page.path}
        updated={site.updated}
        intro={<p>This policy explains what information {site.name} collects when you take a quiz, play a game or contact us, why we collect it and the choices you have. We have tried to keep it short and in plain English.</p>}
        sections={sections}
      />
    </>
  );
}
