import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy | iLearner’s Hub",
  description:
    "How iLearner’s Hub uses personal information from tutoring enquiries, course registrations and email subscriptions.",
};

const sectionHeading = "mb-3 text-xl font-semibold text-slate-900 sm:text-2xl";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-sky-50 px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36">
      <article className="mx-auto max-w-3xl rounded-3xl border border-sky-100 bg-white px-6 py-9 text-base leading-7 text-slate-700 shadow-sm sm:px-12 sm:py-12">
        <header className="mb-9 border-b border-slate-200 pb-7">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Privacy policy
          </h1>
          <p>
            This notice explains how iLearner’s Hub uses personal information when
            you ask about tutoring, register for a course or sign up for our
            email offers.
          </p>
        </header>

        <div className="space-y-8">
          <section aria-labelledby="who-we-are">
            <h2 id="who-we-are" className={sectionHeading}>Who we are</h2>
            <p>
              iLearner’s Hub is responsible for how it uses the personal
              information described in this notice. You can contact us at{" "}
              <a className="font-medium text-blue-800 underline" href="mailto:info@ilearnershub.co.uk">
                info@ilearnershub.co.uk
              </a>{" "}
              or write to iLearner’s Hub, 1–3 Albyn Terrace, Aberdeen AB10 1YP.
            </p>
          </section>

          <section aria-labelledby="what-we-collect">
            <h2 id="what-we-collect" className={sectionHeading}>What we collect</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Facebook and Instagram enquiries.</strong> When you
                submit our Meta lead form, Meta sends us your name, phone number,
                subjects of interest and preferred centre.
              </li>
              <li>
                <strong>Website registrations.</strong> We collect the parent or
                carer’s name and contact details, the student’s name, school or
                institution, study year, course choices and any questions or
                comments you choose to include.
              </li>
              <li>
                <strong>Email subscriptions and other enquiries.</strong> We
                collect your name and email when you sign up for offers. If you
                contact us by email, phone or website chat, we receive the
                contact details and information you choose to share.
              </li>
            </ul>
          </section>

          <section aria-labelledby="how-we-use-it">
            <h2 id="how-we-use-it" className={sectionHeading}>How and why we use it</h2>
            <p>
              We use enquiry details to answer your questions, explain dates,
              fees and availability, and help you book if you decide to
              enrol. We process information to take steps you request before
              entering into a contract with us, or to provide services you have
              booked. Where that basis does not apply, we rely on our legitimate
              interest in responding to enquiries and managing tutoring
              arrangements, including where a parent or carer asks about a
              student’s place.
            </p>
            <p className="mt-3">
              We use your email for offers when you choose to subscribe. You can
              withdraw that consent by emailing us at any time.
            </p>
          </section>

          <section aria-labelledby="who-receives-it">
            <h2 id="who-receives-it" className={sectionHeading}>Who receives it</h2>
            <p>
              The iLearner’s Hub team uses enquiry information to respond and
              manage bookings. We use Google services to record website form
              submissions and send email notifications, and Tawk.to provides
              our website chat. Meta processes information submitted through
              its platform under the{" "}
              <a className="font-medium text-blue-800 underline" href="https://www.facebook.com/privacy/policy/">
                Meta Privacy Policy
              </a>
              {" "}and shares the form responses with us. Contact us if you want
              more information about the providers used for your enquiry.
            </p>
          </section>

          <section aria-labelledby="how-long">
            <h2 id="how-long" className={sectionHeading}>How long we keep it</h2>
            <p>
              We keep information for as long as we need it to deal with your
              request, manage any registration that follows or meet applicable
              record-keeping requirements. How long that takes depends on
              whether you enrol, whether there is an ongoing query and whether
              a legal obligation applies. For email subscriptions, we use your
              details while you remain subscribed and may keep a record of your
              opt-out so we can respect it.
            </p>
          </section>

          <section aria-labelledby="your-rights">
            <h2 id="your-rights" className={sectionHeading}>Your rights</h2>
            <p>
              Depending on the circumstances, you can ask to access or correct
              your information, have it erased, restrict its use or receive a
              portable copy. You can withdraw consent where we rely on it.
            </p>
            <p className="mt-3">
              <strong>You can object</strong> to processing based on our
              legitimate interests and can object to direct marketing at any
              time.
            </p>
            <p className="mt-3">
              To exercise these rights, email{" "}
              <a className="font-medium text-blue-800 underline" href="mailto:info@ilearnershub.co.uk">
                info@ilearnershub.co.uk
              </a>
              . You can also complain to the{" "}
              <a className="font-medium text-blue-800 underline" href="https://ico.org.uk/make-a-complaint/">
                Information Commissioner’s Office (ICO)
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
