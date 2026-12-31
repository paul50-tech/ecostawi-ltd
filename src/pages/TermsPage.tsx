import { getPathFromRoute, PRIMARY_CTAS, type RouteId } from '../data/navigation';
import { Button } from '../components/ui/Button';

export interface TermsPageProps {
  onNavigate: (route: RouteId) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div>
      <section className="eco-section-lg border-b border-border-hairline bg-canvas">
        <div className="eco-container">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex max-w-[65ch] flex-col gap-3 lg:col-span-8">
              <p className="type-kicker text-earth-700">EcoStawi Ltd</p>
              <h1 className="type-h1 text-ink-900">Website Terms of Use</h1>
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
            {/* 1. Acceptance of Terms */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">1. Acceptance of Terms</h2>
              <p className="type-body text-ink-700">
                Welcome to{' '}
                <a
                  href="https://ecostawi.com"
                  className="font-medium text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700"
                >
                  https://ecostawi.com
                </a>{' '}
                (the &ldquo;Website&rdquo;), operated by EcoStawi Ltd
                (&ldquo;EcoStawi&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;), a company
                incorporated under the laws of the Republic of Kenya.
              </p>
              <p className="type-body text-ink-700">
                By accessing, browsing or using this Website, you agree to be
                bound by these Terms of Use and our{' '}
                <a
                  href={getPathFromRoute('privacy')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('privacy');
                  }}
                  className="font-medium text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700"
                >
                  Privacy Policy
                </a>
                .
              </p>
              <p className="type-body text-ink-700">
                If you do not agree with these Terms, please discontinue your
                use of the Website.
              </p>
            </section>

            {/* 2. Purpose and Scope of the Website */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                2. Purpose and Scope of the Website
              </h2>
              <p className="type-body text-ink-700">
                This Website provides information about EcoStawi&apos;s
                environmental, climate and technology activities, services,
                projects, digital solutions, partnerships and institutional
                engagements.
              </p>
              <p className="type-body text-ink-700">
                Its purpose is to facilitate information sharing, professional
                engagement, project enquiries, consultation requests and
                potential commercial partnerships.
              </p>
              <p className="type-body text-ink-700">
                The information published on this Website is provided for general
                informational and business enquiry purposes only.
              </p>
              <p className="type-body text-ink-700">
                Nothing on this Website constitutes:
              </p>
              <ul className="list-disc space-y-1.5 pl-6 type-body text-ink-700">
                <li>A binding commercial offer or contractual commitment.</li>
                <li>A guarantee of project acceptance or service delivery.</li>
                <li>A professional legal, financial or environmental opinion.</li>
                <li>
                  A guarantee of specific ecological, agricultural, carbon or
                  financial outcomes.
                </li>
              </ul>
              <p className="type-body text-ink-700">
                All consultancy, environmental restoration, seedling supply,
                digital monitoring, carbon project development and related
                engagements shall be governed by separate written agreements
                executed by the relevant parties.
              </p>
            </section>

            {/* 3. Estimates, Projections and Reporting Integrity */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                3. Estimates, Projections and Reporting Integrity
              </h2>
              <p className="type-body text-ink-700">
                EcoStawi is committed to transparency, scientific integrity and
                responsible environmental reporting.
              </p>
              <p className="type-body text-ink-700">
                Any indicative figures, project targets, restoration estimates,
                seedling survival benchmarks, carbon sequestration projections,
                environmental impact assessments or technology capabilities
                presented on this Website should be understood as illustrative
                unless expressly identified as independently verified results.
              </p>
              <p className="type-body text-ink-700">
                Actual outcomes may vary depending on site conditions, ecological
                factors, climatic conditions, implementation methods, monitoring
                periods and applicable verification standards.
              </p>
              <p className="type-body text-ink-700">
                No projected environmental, agricultural or carbon outcome should
                be treated as a guaranteed result or independently verified
                achievement unless expressly documented as such.
              </p>
            </section>

            {/* 4. User Submissions and Uploaded Materials */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                4. User Submissions and Uploaded Materials
              </h2>
              <p className="type-body text-ink-700">
                Users may submit enquiries, project briefs, requests for
                proposals, partnership applications, maps and other supporting
                documents through designated Website forms.
              </p>
              <p className="type-body text-ink-700">
                By submitting information or uploading materials, you confirm
                that:
              </p>
              <ol className="list-decimal space-y-1.5 pl-6 type-body text-ink-700">
                <li>
                  The information provided is accurate to the best of your
                  knowledge.
                </li>
                <li>
                  You have the authority and legal right to submit the
                  information and any accompanying materials.
                </li>
                <li>
                  Your submission does not unlawfully infringe the rights of
                  another person or organisation.
                </li>
                <li>
                  Any personal data belonging to third parties has been obtained
                  and shared in accordance with applicable legal requirements.
                </li>
              </ol>
              <p className="type-body text-ink-700">
                You retain ownership of proprietary documents and materials
                submitted to EcoStawi.
              </p>
              <p className="type-body text-ink-700">
                By submitting these materials, you grant EcoStawi a limited,
                non-exclusive right to receive, review, store and internally
                share them with relevant employees, professional advisers and
                authorised technical partners solely for evaluating your enquiry,
                preparing a response or performing an agreed engagement.
              </p>
              <p className="type-body text-ink-700">
                This permission does not transfer ownership of your intellectual
                property to EcoStawi.
              </p>
              <p className="type-body text-ink-700">
                Users must not submit malicious software, unlawful content or
                confidential third-party information without the necessary
                authority.
              </p>
            </section>

            {/* 5. Intellectual Property Rights */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                5. Intellectual Property Rights
              </h2>
              <p className="type-body text-ink-700">
                Unless otherwise stated, all intellectual property published or
                displayed on this Website belongs to EcoStawi Ltd or its
                respective licensors.
              </p>
              <p className="type-body text-ink-700">This includes:</p>
              <ul className="list-disc space-y-1.5 pl-6 type-body text-ink-700">
                <li>The EcoStawi name, logo and brand identity.</li>
                <li>
                  The tagline &ldquo;Verified Nature. Bankable Impact.&rdquo;
                </li>
                <li>
                  Website text, graphics, photographs and visual materials.
                </li>
                <li>Publications, reports and informational content.</li>
                <li>
                  Project methodologies, proprietary materials and technical
                  documentation published on the Website.
                </li>
                <li>
                  Descriptions of digital platforms, including EcoStawi Field
                  OS.
                </li>
                <li>Website design, structure and presentation.</li>
              </ul>
              <p className="type-body text-ink-700">
                These materials are protected under applicable Kenyan and
                international intellectual property laws.
              </p>
              <p className="type-body text-ink-700">
                You may access, view, download or print Website materials for
                personal, internal business evaluation or non-commercial
                reference, provided that the materials are not modified and all
                applicable proprietary notices are retained.
              </p>
              <p className="type-body text-ink-700">
                Without prior written permission from EcoStawi, you may not:
              </p>
              <ol className="list-decimal space-y-1.5 pl-6 type-body text-ink-700">
                <li>Reproduce or commercially distribute Website content.</li>
                <li>Republish or modify proprietary materials.</li>
                <li>
                  Copy, reverse engineer or commercially exploit protected
                  software or technical materials.
                </li>
                <li>
                  Use EcoStawi&apos;s name, logo or brand identity in a manner
                  that suggests unauthorised affiliation or endorsement.
                </li>
                <li>
                  Systematically scrape, extract or reproduce Website content
                  for commercial purposes.
                </li>
              </ol>
              <p className="type-body text-ink-700">
                Nothing in these Terms transfers ownership of EcoStawi&apos;s
                intellectual property to Website users.
              </p>
            </section>

            {/* 6. Client Portals and Restricted Digital Access */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                6. Client Portals and Restricted Digital Access
              </h2>
              <p className="type-body text-ink-700">
                Certain EcoStawi services, including ESG dashboards, project
                registers, monitoring systems and other digital platforms, may be
                accessible only to authorised clients, institutional partners and
                approved users.
              </p>
              <p className="type-body text-ink-700">
                Where access credentials are issued, users are responsible for:
              </p>
              <ul className="list-disc space-y-1.5 pl-6 type-body text-ink-700">
                <li>Maintaining the confidentiality of their login credentials.</li>
                <li>Preventing unauthorised access to their accounts.</li>
                <li>
                  Notifying EcoStawi promptly of suspected credential compromise
                  or unauthorised account activity.
                </li>
                <li>Using the platforms only for their authorised purposes.</li>
              </ul>
              <p className="type-body text-ink-700">
                EcoStawi reserves the right to suspend or restrict access where
                necessary to protect its systems, users, clients or legitimate
                business interests, subject to applicable agreements and laws.
              </p>
            </section>

            {/* 7. Acceptable Use */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">7. Acceptable Use</h2>
              <p className="type-body text-ink-700">
                You agree to use this Website lawfully and responsibly.
              </p>
              <p className="type-body text-ink-700">You must not:</p>
              <ol className="list-decimal space-y-1.5 pl-6 type-body text-ink-700">
                <li>
                  Use the Website in violation of applicable Kenyan or
                  international laws.
                </li>
                <li>
                  Attempt to gain unauthorised access to servers, databases,
                  dashboards or connected networks.
                </li>
                <li>
                  Introduce malicious code, viruses or other harmful software.
                </li>
                <li>
                  Interfere with the security, functionality or availability of
                  the Website.
                </li>
                <li>
                  Use automated tools to scrape, extract or harvest Website
                  information without authorisation.
                </li>
                <li>
                  Misrepresent your identity, organisational affiliation or
                  authority when submitting information.
                </li>
                <li>
                  Use the Website to distribute unlawful, misleading or harmful
                  material.
                </li>
              </ol>
              <p className="type-body text-ink-700">
                EcoStawi reserves the right to take reasonable measures to
                address misuse, including restricting access and pursuing
                appropriate legal remedies where necessary.
              </p>
            </section>

            {/* 8. Disclaimers and Limitation of Liability */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                8. Disclaimers and Limitation of Liability
              </h2>
              <p className="type-body text-ink-700">
                This Website and its publicly available content are provided on an
                &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis.
              </p>
              <p className="type-body text-ink-700">
                While EcoStawi makes reasonable efforts to maintain accurate,
                relevant and updated information, we do not warrant that:
              </p>
              <ul className="list-disc space-y-1.5 pl-6 type-body text-ink-700">
                <li>All Website content will always be complete or error-free.</li>
                <li>The Website will operate without interruption.</li>
                <li>
                  All information will remain current or applicable to every
                  user&apos;s circumstances.
                </li>
                <li>
                  The Website will be free from all technical vulnerabilities or
                  interruptions.
                </li>
              </ul>
              <p className="type-body text-ink-700">
                To the fullest extent permitted by applicable Kenyan law,
                EcoStawi shall not be liable for losses or damages arising from
                the use of, inability to access, or reliance upon general Website
                information.
              </p>
              <p className="type-body text-ink-700">
                Nothing in these Terms excludes or limits liability that cannot
                lawfully be excluded or limited under Kenyan law.
              </p>
              <p className="type-body text-ink-700">
                Separate contracts governing EcoStawi&apos;s professional
                services, projects, technology solutions or commercial
                engagements shall determine the respective rights, obligations
                and liabilities of the contracting parties.
              </p>
            </section>

            {/* 9. Governing Law and Dispute Resolution */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">
                9. Governing Law and Dispute Resolution
              </h2>
              <p className="type-body text-ink-700">
                These Terms of Use shall be governed by and interpreted in
                accordance with the laws of the Republic of Kenya.
              </p>
              <p className="type-body text-ink-700">
                Any dispute arising from or relating to these Terms or the use of
                this Website shall, in the first instance, be addressed through
                good-faith discussions between the parties.
              </p>
              <p className="type-body text-ink-700">
                Where an amicable resolution cannot be achieved, the dispute may
                be referred to the competent courts of the Republic of Kenya,
                subject to applicable law.
              </p>
            </section>

            {/* 10. Amendments and Updates */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">10. Amendments and Updates</h2>
              <p className="type-body text-ink-700">
                EcoStawi reserves the right to revise or update these Terms of
                Use where necessary to reflect changes in its business
                operations, digital services, legal requirements or Website
                functionality.
              </p>
              <p className="type-body text-ink-700">
                Revised Terms will be published on this Website together with an
                updated revision date.
              </p>
              <p className="type-body text-ink-700">
                Continued use of the Website following publication of revised
                Terms constitutes acceptance of those changes to the extent
                permitted by applicable law.
              </p>
            </section>

            {/* 11. Contact Information */}
            <section className="flex flex-col gap-3 border-b border-border-hairline pb-8">
              <h2 className="type-h3 text-ink-900">11. Contact Information</h2>
              <p className="type-body text-ink-700">
                For questions, clarification or concerns regarding these Terms
                of Use, please contact:
              </p>
              <div className="type-body flex flex-col gap-2 rounded-xl border border-border-hairline bg-canvas p-5 text-ink-700 sm:gap-1.5 sm:p-6">
                <p className="font-semibold text-ink-900">EcoStawi Ltd</p>
                <p className="break-words">
                  Email:{' '}
                  <a
                    href="mailto:info@ecostawi.com"
                    className="inline-flex min-h-[44px] items-center break-all font-medium text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700 sm:inline sm:min-h-0 sm:break-normal"
                  >
                    info@ecostawi.com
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
                <p className="break-words">
                  Website:{' '}
                  <a
                    href="https://ecostawi.com"
                    className="inline-flex min-h-[44px] items-center break-all font-medium text-forest-900 underline decoration-forest-900/35 underline-offset-4 hover:text-earth-700 sm:inline sm:min-h-0 sm:break-normal"
                  >
                    https://ecostawi.com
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
                onClick={() => onNavigate('privacy')}
              >
                Privacy Policy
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
