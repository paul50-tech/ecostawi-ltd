import { getPathFromRoute, PRIMARY_CTAS, type RouteId } from '../data/navigation';
import { Button } from '../components/ui/Button';

export interface PrivacyPageProps {
  onNavigate: (route: RouteId) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div>
      <section className="eco-section-lg border-b border-border-hairline bg-canvas">
        <div className="eco-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex max-w-[65ch] flex-col gap-3 lg:col-span-8">
              <p className="type-kicker text-earth-700">EcoStawi Ltd</p>
              <h1 className="type-h1 text-ink-900">Privacy Policy</h1>
              <div className="flex flex-wrap items-center gap-2 text-sm text-ink-500">
                <span>Effective Date: 10 December 2026</span>
                <span aria-hidden="true">·</span>
                <span>Last Updated: 10 December 2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="eco-section-lg bg-surface">
        <div className="eco-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="flex max-w-[65ch] flex-col gap-12 leading-[1.7] lg:col-span-8">
            {/* 1. Introduction */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">1. Introduction</h2>
              <p className="type-body text-ink-700">
                EcoStawi Ltd (&ldquo;EcoStawi&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) is an environmental,
                climate and technology enterprise incorporated in the Republic of
                Kenya under the Companies Act, 2015.
              </p>
              <p className="type-body text-ink-700">
                We respect your privacy and are committed to protecting personal
                data in accordance with the Kenya Data Protection Act, 2019, its
                applicable regulations and other relevant laws.
              </p>
              <p className="type-body text-ink-700">
                This Privacy Policy explains how we collect, use, process, store,
                disclose and protect personal data when you visit our website at{' '}
                <a
                  href="https://ecostawi.com"
                  className="font-medium text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700"
                >
                  https://ecostawi.com
                </a>
                , submit an enquiry or project proposal, engage with our
                services, enter into a partnership with us, or access our digital
                platforms, portals and dashboards.
              </p>
              <p className="type-body text-ink-700">
                By interacting with our website or services, you acknowledge that
                you have been informed of the data processing practices described
                in this Policy.
              </p>
            </section>

            {/* 2. Personal Data We Collect */}
            <section className="flex flex-col gap-5 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">2. Personal Data We Collect</h2>
              <p className="type-body text-ink-700">
                The categories of personal data we collect depend on the nature
                of your engagement with EcoStawi. These may include:
              </p>

              <div className="flex flex-col gap-2.5">
                <h3 className="type-h4 text-ink-900">
                  2.1 Enquiry and Contact Information
                </h3>
                <p className="type-body text-ink-700">
                  When you submit a contact form, request a consultation, submit
                  a project proposal or express interest in a partnership, we may
                  collect:
                </p>
                <ul className="list-disc space-y-1.5 pl-6 type-body text-ink-700">
                  <li>Full name and organisation.</li>
                  <li>Professional role or designation.</li>
                  <li>Email address and telephone number.</li>
                  <li>Country, county and project location.</li>
                  <li>Area of interest and nature of enquiry.</li>
                  <li>Project description, proposed timelines and indicative budget.</li>
                  <li>Documents, maps and other files voluntarily submitted.</li>
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                <h3 className="type-h4 text-ink-900">
                  2.2 Client, Partner and Supplier Information
                </h3>
                <p className="type-body text-ink-700">
                  Where you engage with EcoStawi commercially or operationally, we
                  may collect relevant business and administrative information,
                  including:
                </p>
                <ul className="list-disc space-y-1.5 pl-6 type-body text-ink-700">
                  <li>Business registration and identification details.</li>
                  <li>Tax compliance and statutory documentation.</li>
                  <li>Authorised representative information.</li>
                  <li>
                    Contractual and payment information, including bank or
                    mobile-money details where necessary.
                  </li>
                  <li>Supplier, technical partner and institutional records.</li>
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                <h3 className="type-h4 text-ink-900">
                  2.3 Field, Geospatial and Project Information
                </h3>
                <p className="type-body text-ink-700">
                  In connection with our environmental restoration, climate and
                  digital monitoring activities, we may process project-related
                  information such as:
                </p>
                <ul className="list-disc space-y-1.5 pl-6 type-body text-ink-700">
                  <li>Georeferenced project data and geographical coordinates.</li>
                  <li>Farm, land and plot boundaries or polygons.</li>
                  <li>Nursery records, seedling batches and planting information.</li>
                  <li>
                    Field monitoring, survival assessments and restoration progress
                    records.
                  </li>
                  <li>
                    Community participation and project implementation records.
                  </li>
                </ul>
                <p className="type-body text-ink-700">
                  Where such information identifies or can reasonably be linked to
                  an individual, including smallholder farmers, landowners or
                  community members, we will process it in accordance with
                  applicable data protection requirements, appropriate lawful
                  bases and relevant project agreements.
                </p>
                <p className="type-body text-ink-700">
                  Any collection or processing of biometric or other sensitive
                  personal data will be subject to applicable legal requirements
                  and additional safeguards.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                <h3 className="type-h4 text-ink-900">
                  2.4 Technical and Website Usage Information
                </h3>
                <p className="type-body text-ink-700">
                  When you visit our website, certain technical information may be
                  collected automatically, including:
                </p>
                <ul className="list-disc space-y-1.5 pl-6 type-body text-ink-700">
                  <li>Internet Protocol (IP) address.</li>
                  <li>Browser type and operating system.</li>
                  <li>Device information.</li>
                  <li>Referring pages and website activity.</li>
                  <li>Cookie identifiers and related usage information.</li>
                </ul>
              </div>
            </section>

            {/* 3. How We Use Personal Data */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">3. How We Use Personal Data</h2>
              <p className="type-body text-ink-700">
                EcoStawi processes personal data only where there is a lawful
                basis for doing so, including consent, contractual necessity,
                legal obligations or legitimate interests, as applicable.
              </p>
              <p className="type-body text-ink-700">We may use personal data to:</p>
              <ol className="list-decimal space-y-1.5 pl-6 type-body text-ink-700">
                <li>
                  Respond to enquiries, requests for proposals, consultation
                  requests and partnership applications.
                </li>
                <li>
                  Assess project feasibility, define project scope and prepare
                  technical or commercial proposals.
                </li>
                <li>
                  Manage client relationships, supplier onboarding and
                  institutional partnerships.
                </li>
                <li>
                  Coordinate environmental restoration, nursery operations and
                  field implementation.
                </li>
                <li>
                  Administer community participation and applicable
                  benefit-sharing or incentive programmes.
                </li>
                <li>
                  Provide authorised clients and institutional partners with
                  access to relevant project information, reporting systems and
                  ESG dashboards.
                </li>
                <li>
                  Support project monitoring, environmental reporting and
                  independent verification.
                </li>
                <li>
                  Meet applicable statutory, tax, environmental and regulatory
                  obligations.
                </li>
                <li>
                  Maintain, secure and improve our website, digital infrastructure
                  and services.
                </li>
              </ol>
              <p className="type-body text-ink-700">
                We will not use personal data for purposes incompatible with the
                purposes for which it was collected without an appropriate lawful
                basis.
              </p>
            </section>

            {/* 4. Lawful Basis for Processing */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                4. Lawful Basis for Processing
              </h2>
              <p className="type-body text-ink-700">
                Depending on the circumstances, EcoStawi may rely on one or more
                of the following lawful bases:
              </p>
              <ul className="list-disc space-y-1.5 pl-6 type-body text-ink-700">
                <li>
                  Consent: Where an individual has freely agreed to a specific
                  processing activity.
                </li>
                <li>
                  Contractual necessity: Where processing is necessary to enter
                  into or perform an agreement.
                </li>
                <li>
                  Legal obligation: Where processing is necessary to comply with
                  applicable laws and regulatory requirements.
                </li>
                <li>
                  Legitimate interests: Where processing is necessary for
                  legitimate business purposes and does not override the rights
                  and freedoms of the individual.
                </li>
              </ul>
              <p className="type-body text-ink-700">
                Where processing is based on consent, you may withdraw that
                consent at any time. Withdrawal does not affect the lawfulness of
                processing carried out before withdrawal.
              </p>
            </section>

            {/* 5. Cookies and Website Analytics */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                5. Cookies and Website Analytics
              </h2>
              <p className="type-body text-ink-700">
                Our website may use essential cookies and similar technologies to
                support website functionality, security and user experience.
              </p>
              <p className="type-body text-ink-700">
                We may also use analytics technologies to understand website
                traffic, visitor behaviour and website performance.
              </p>
              <p className="type-body text-ink-700">
                Where required by applicable law, non-essential cookies and
                analytics technologies will only be activated after obtaining the
                appropriate consent.
              </p>
              <p className="type-body text-ink-700">
                You may manage or disable cookies through your browser settings.
                Disabling certain cookies may affect the functionality of parts of
                our website.
              </p>
            </section>

            {/* 6. Sharing and Disclosure of Personal Data */}
            <section className="flex flex-col gap-4 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                6. Sharing and Disclosure of Personal Data
              </h2>
              <p className="type-body text-ink-700">
                EcoStawi does not sell or rent personal data to third parties.
              </p>
              <p className="type-body text-ink-700">
                We may share relevant information, strictly where necessary and
                subject to appropriate safeguards, with:
              </p>

              <div className="flex flex-col gap-1.5">
                <h3 className="type-h4 text-ink-900">
                  6.1 Technical Partners and Subcontractors
                </h3>
                <p className="type-body text-ink-700">
                  Qualified agronomists, surveyors, environmental specialists,
                  implementation partners and other professional service providers
                  engaged in specific projects or assignments.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <h3 className="type-h4 text-ink-900">
                  6.2 Technology and Service Providers
                </h3>
                <p className="type-body text-ink-700">
                  Trusted providers of cloud hosting, website infrastructure,
                  email, cybersecurity, software and digital services who support
                  our operations and process information on our behalf.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <h3 className="type-h4 text-ink-900">
                  6.3 Clients, Institutional Partners and Project Stakeholders
                </h3>
                <p className="type-body text-ink-700">
                  Authorised organisations and project partners may receive
                  relevant project information where necessary for contractual
                  delivery, monitoring, reporting or verification.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <h3 className="type-h4 text-ink-900">
                  6.4 Auditors and Regulatory Authorities
                </h3>
                <p className="type-body text-ink-700">
                  Independent auditors, carbon standard verification bodies,
                  government agencies and other competent authorities where
                  disclosure is required by law or necessary for legitimate
                  project verification and regulatory purposes.
                </p>
              </div>

              <p className="type-body text-ink-700">
                Where third parties process personal data on our behalf, we will
                seek to ensure that appropriate contractual and organisational
                safeguards are in place.
              </p>
            </section>

            {/* 7. International Data Transfers */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                7. International Data Transfers
              </h2>
              <p className="type-body text-ink-700">
                EcoStawi operates from Kenya, but certain technology providers,
                cloud infrastructure, software platforms and institutional
                partners may be located outside Kenya.
              </p>
              <p className="type-body text-ink-700">
                Where personal data is transferred outside Kenya, we will ensure
                that the transfer complies with the Kenya Data Protection Act,
                2019 and applicable regulations.
              </p>
              <p className="type-body text-ink-700">
                This includes implementing appropriate safeguards, contractual
                protections and other legally required measures, depending on the
                nature of the information and destination country.
              </p>
            </section>

            {/* 8. Data Retention */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">8. Data Retention</h2>
              <p className="type-body text-ink-700">
                We retain personal data only for as long as reasonably necessary
                to fulfil the purposes for which it was collected, meet
                contractual obligations, comply with applicable laws and resolve
                legitimate business or legal requirements.
              </p>
              <p className="type-body text-ink-700">
                Retention periods may vary depending on the nature of the
                information, the relevant project, statutory record-keeping
                obligations and applicable contractual arrangements.
              </p>
              <p className="type-body text-ink-700">
                Where personal data is no longer required, we will take
                appropriate steps to securely delete, anonymise or otherwise
                dispose of it, subject to applicable legal obligations.
              </p>
            </section>

            {/* 9. Data Security */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">9. Data Security</h2>
              <p className="type-body text-ink-700">
                EcoStawi takes reasonable technical and organisational measures to
                protect personal data against unauthorised access, disclosure,
                alteration, loss or destruction.
              </p>
              <p className="type-body text-ink-700">
                These measures may include access restrictions, appropriate
                authentication procedures, secure data storage, confidentiality
                obligations and relevant system security controls.
              </p>
              <p className="type-body text-ink-700">
                However, no method of electronic transmission or storage can be
                guaranteed to be completely secure. We therefore cannot guarantee
                absolute security of information transmitted through the internet.
              </p>
            </section>

            {/* 10. Your Data Protection Rights */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                10. Your Data Protection Rights
              </h2>
              <p className="type-body text-ink-700">
                Subject to applicable legal conditions and limitations, you have
                the right to:
              </p>
              <ol className="list-decimal space-y-1.5 pl-6 type-body text-ink-700">
                <li>Be informed about the use of your personal data.</li>
                <li>Request access to personal data held about you.</li>
                <li>
                  Request correction of inaccurate, incomplete or misleading
                  personal data.
                </li>
                <li>
                  Request deletion or erasure of personal data where legally
                  applicable.
                </li>
                <li>Object to the processing of your personal data.</li>
                <li>Request restriction of processing where applicable.</li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>Exercise your right to data portability where applicable.</li>
                <li>
                  Lodge a complaint with the Office of the Data Protection
                  Commissioner.
                </li>
              </ol>
              <p className="type-body text-ink-700">
                To exercise these rights, contact us using the details provided
                in Section 13.
              </p>
              <p className="type-body text-ink-700">
                We may request reasonable information to verify your identity
                before responding to a request. Certain rights may be subject to
                lawful exemptions or statutory limitations.
              </p>
            </section>

            {/* 11. Third-Party Websites and Platforms */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                11. Third-Party Websites and Platforms
              </h2>
              <p className="type-body text-ink-700">
                Our website may contain links to third-party websites,
                publications, partner platforms or external digital services.
              </p>
              <p className="type-body text-ink-700">
                EcoStawi does not control these external platforms and is not
                responsible for their privacy practices, content or security
                arrangements.
              </p>
              <p className="type-body text-ink-700">
                We encourage users to review the relevant privacy policies and{' '}
                <a
                  href={getPathFromRoute('terms')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('terms');
                  }}
                  className="font-medium text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700"
                >
                  terms of use
                </a>{' '}
                before submitting personal information to third-party platforms.
              </p>
            </section>

            {/* 12. Changes to This Privacy Policy */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                12. Changes to This Privacy Policy
              </h2>
              <p className="type-body text-ink-700">
                EcoStawi may update this Privacy Policy from time to time to
                reflect changes in applicable laws, business operations,
                technology, services or data processing practices.
              </p>
              <p className="type-body text-ink-700">
                Any updated version will be published on our website with a
                revised effective or last-updated date.
              </p>
              <p className="type-body text-ink-700">
                We encourage visitors, clients and partners to review this Policy
                periodically.
              </p>
            </section>

            {/* 13. Contact and Data Protection Enquiries */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                13. Contact and Data Protection Enquiries
              </h2>
              <p className="type-body text-ink-700">
                For questions concerning this Privacy Policy, requests relating
                to your personal data or the exercise of your data protection
                rights, please contact:
              </p>
              <div className="type-body flex flex-col gap-2 rounded-xl border border-border-hairline bg-canvas p-5 text-ink-700 sm:gap-1.5 sm:p-6">
                <p className="font-semibold text-ink-900">
                  EcoStawi Ltd — Data Protection Contact
                </p>
                <p className="break-words">
                  Email:{' '}
                  <a
                    href="mailto:info@ecostawi.com"
                    className="inline-flex min-h-[44px] items-center break-all font-medium text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700 sm:inline sm:min-h-0 sm:break-normal"
                  >
                    info@ecostawi.com
                  </a>
                </p>
                <p className="break-words">
                  Privacy enquiries:{' '}
                  <a
                    href="mailto:privacy@ecostawi.com"
                    className="inline-flex min-h-[44px] items-center break-all font-medium text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700 sm:inline sm:min-h-0 sm:break-normal"
                  >
                    privacy@ecostawi.com
                  </a>
                </p>
                <p>
                  Telephone:{' '}
                  <a
                    href="tel:+254187449426"
                    className="inline-flex min-h-[44px] items-center font-medium tabular-nums text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700 sm:inline sm:min-h-0"
                  >
                    +254 187 449426
                  </a>
                  {' / '}
                  <a
                    href="tel:+254187449427"
                    className="inline-flex min-h-[44px] items-center font-medium tabular-nums text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700 sm:inline sm:min-h-0"
                  >
                    +254 187 449427
                  </a>
                </p>
                <p>Postal Address: P.O.Box 6092 - 00100, Nairobi, Kenya.</p>
                <p>
                  Office Location:{' '}
                  <a
                    href="https://maps.app.goo.gl/hVnXDX292Wv9PRnf7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700"
                  >
                    Railways Court, Utawala, Nairobi. Next to Muungano Police Station.
                  </a>
                </p>
                <p className="break-words">
                  Website:{' '}
                  <a
                    href="https://ecostawi.com"
                    className="inline-flex min-h-[44px] items-center break-all font-medium text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700 sm:inline sm:min-h-0 sm:break-normal"
                  >
                    https://ecostawi.com
                  </a>
                </p>
              </div>
              <p className="type-small pt-2 text-ink-500">
                &copy; 2026 EcoStawi Ltd. All rights reserved.
              </p>
            </section>

            <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
                onClick={() => onNavigate('contact')}
              >
                {PRIMARY_CTAS.discussProject}
              </Button>
              <Button
                variant="secondary"
                size="md"
                className="w-full sm:w-auto"
                onClick={() => onNavigate('terms')}
              >
                Terms of Use
              </Button>
              <Button
                variant="secondary"
                size="md"
                className="w-full sm:w-auto"
                onClick={() => onNavigate('home')}
              >
                Back to Home
              </Button>
            </div>
          </div>
          </div>
        </div>
      </section>
    </div>
  );
}
