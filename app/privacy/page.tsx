import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Cross Check It",
  description: "How Cross Check It collects, uses and protects your personal data.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  // The email is only mentioned when SITE.contactEmail is set in lib/site.ts.
  const email = SITE.contactEmail;
  return (
    <>
      <Nav />
      <main className="container">
        <article className="prose-wrap">
          <h1>Privacy Policy</h1>
          <p className="updated">Last updated: 15 November 2026</p>

          <div className="prose">
            <p>
              Cross Check It (“we”, “us”) is based in the European Union and follows the General Data Protection
              Regulation (GDPR). This policy explains what personal data we collect through this website, why we
              collect it, and the choices you have. In short: we collect very little, we use it only to contact you
              about Cross Check It, and we never sell it.
            </p>

            <h2>1. Who is responsible for your data</h2>
            <p>
              Cross Check It is the data controller for the personal data described in this policy.
              {email && (
                <>
                  {" "}You can reach us at <strong>{email}</strong>.
                </>
              )}
            </p>

            <h2>2. What we collect</h2>
            <ul>
              <li>
                <strong>Pro waitlist.</strong> If you join the waitlist, we collect your first name, last name and
                email address.
              </li>
              <li>
                <strong>Technical data.</strong> Like any website, our hosting provider automatically records basic
                technical information when you visit, such as your IP address, browser type and the pages requested.
                We use it to deliver the site and keep it secure.
              </li>
              <li>
                <strong>Messages you send us.</strong> If you email us, we keep the message and your email address so
                we can reply.
              </li>
            </ul>
            <p>
              This website does not use advertising or tracking cookies, and you do not need an account to browse it.
              If this changes, we will update this policy and ask for your consent where the law requires it.
            </p>

            <h2>3. How we use your data</h2>
            <ul>
              <li>To email you about Pro access, product updates and news about Cross Check It, including marketing.</li>
              <li>To reply to your questions.</li>
              <li>To run, secure and improve the website.</li>
            </ul>
            <p>We do not use your data for anything unrelated to Cross Check It.</p>

            <h2>4. Legal basis</h2>
            <p>
              We email you because you gave your consent by joining the waitlist (Article 6(1)(a) GDPR). You can
              withdraw it at any time. We process technical data based on our legitimate interest in running a secure
              website (Article 6(1)(f) GDPR), and we answer your messages based on our legitimate interest in
              responding to you.
            </p>

            <h2>5. We do not sell your data</h2>
            <p>
              We do not sell, rent or trade your personal data, and we do not share it with third parties for their
              own advertising.
            </p>

            <h2>6. Who we share data with</h2>
            <p>
              We use trusted service providers who process data on our behalf and only on our instructions: our
              website hosting provider (Vercel) and the tools we use to store the waitlist and send emails. We may
              also disclose data if the law requires it. Some providers are located outside the European Economic
              Area; where that happens, we rely on safeguards recognised under the GDPR, such as the European
              Commission’s Standard Contractual Clauses.
            </p>

            <h2>7. How long we keep it</h2>
            <p>
              We keep waitlist details until you unsubscribe or ask us to delete them. Technical logs are kept by our
              hosting provider for a short period. Emails you send us are kept as long as needed to deal with your
              request.
            </p>

            <h2>8. Your rights</h2>
            <p>Under the GDPR you have the right to:</p>
            <ul>
              <li>access the personal data we hold about you;</li>
              <li>have inaccurate data corrected;</li>
              <li>have your data deleted;</li>
              <li>restrict or object to how we use it;</li>
              <li>receive your data in a portable format;</li>
              <li>withdraw your consent at any time, without affecting what we did before.</li>
            </ul>
            <p>
              {email ? (
                <>
                  To use any of these rights, email <strong>{email}</strong>.
                </>
              ) : (
                <>To use any of these rights, reply to any email we send you.</>
              )}{" "}
              You can also unsubscribe from any marketing email using the link at the bottom of it. If you are unhappy with how we handle your data, you have the
              right to complain to your local data protection authority.
            </p>

            <h2>9. Security</h2>
            <p>
              We use reasonable technical and organisational measures to protect your data, including encrypted
              connections (HTTPS) and limiting access to the people who need it. No system is completely secure, so we
              cannot guarantee absolute security.
            </p>

            <h2>10. Children</h2>
            <p>This website is not aimed at children under 16, and we do not knowingly collect their data.</p>

            <h2>11. Our apps and browser plugin</h2>
            <p>
              This policy covers this website and the Pro waitlist. Our mobile app and Chrome plugin may collect
              additional data, and their privacy information will be published when they launch.
            </p>

            <h2>12. Changes to this policy</h2>
            <p>
              We may update this policy from time to time. The date at the top shows when it last changed. If the
              changes are significant, we will let you know by email.
            </p>
          </div>
        </article>
      </main>
    </>
  );
}
