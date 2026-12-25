import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMeta, pageSchema } from "@/lib/meta";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import site from "@/data/site.json";

const page = {
  title: "Contact Us",
  description: `Contact ${site.name}: questions, quiz ideas, corrections, partnerships or a request to delete a result.`,
  path: "/contact/",
};

export const metadata = pageMeta(page);

export default function ContactPage() {
  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <>
      <JsonLd
        data={{
          ...pageSchema("ContactPage", page),
          mainEntity: { "@type": "Organization", name: site.runBy, url: site.runByUrl, email: site.email, contactPoint: { "@type": "ContactPoint", email: site.email, contactType: "customer support", availableLanguage: "English" } },
        }}
      />
      <Breadcrumbs trail={[{ name: "Contact us", path: page.path }]} />
      <div className="wrap section article long-read">
        <h1 className="page-title">Contact us</h1>
        <p className="lead">Found a mistake, have an idea for a quiz or want a result deleted? We read every message and try to reply within a few working days.</p>

        <div className="contact-cards">
          <div className="frame">
            <h2>Email</h2>
            <p>{mail}</p>
          </div>
          <div className="frame">
            <h2>Delete a result</h2>
            <p>Send us the result’s link. Results aren’t saved with your name, so the link is how we find it.</p>
          </div>
          <div className="frame">
            <h2>Privacy requests</h2>
            <p>Ask what we hold about you, or ask us to delete it. See our <Link href="/privacy-policy#your-rights">privacy policy</Link>.</p>
          </div>
        </div>

        <h2>Send us a message</h2>
        <ContactForm />
        <p className="note">We use your name and email only to answer you, and we delete messages once they are no longer needed, as our <Link href="/privacy-policy">privacy policy</Link> explains. Please don’t include sensitive personal details.</p>

        <h2>What can we help with?</h2>
        <ul className="article-list">
          <li><strong>Corrections:</strong> a typo, a wrong fact or a broken page. Tell us the page and what is wrong.</li>
          <li><strong>Quiz ideas:</strong> a topic you would like a quiz about, or a question you think we should add.</li>
          <li><strong>Results:</strong> deleting a result, or a problem saving or sharing one.</li>
          <li><strong>Partnerships and press:</strong> working with us or writing about {site.name}.</li>
        </ul>

        <h2>Who you are writing to</h2>
        <p>{site.name} is run by <a href={site.runByUrl} rel="noopener">{site.runBy}</a>. Learn more <Link href="/about">about us</Link>.</p>
        <p className="note">If you need urgent help with your health or safety, please contact a doctor or your local emergency number. We can’t give medical or psychological advice.</p>
      </div>
    </>
  );
}
