export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-gray-500 mb-10">Last updated: January 2025</p>

        <div className="card p-8 prose prose-gray max-w-none space-y-8">
          {[
            {
              title: '1. Information We Collect',
              body: 'We collect information you provide when creating an account (name, email, password), information you add to your profile (bio, skills, portfolio), and usage data (pages visited, searches performed). We do not sell your personal data to third parties.'
            },
            {
              title: '2. How We Use Your Information',
              body: 'We use your information to provide and improve the Freelyst platform, to match freelancers with relevant job opportunities, to facilitate communication between clients and freelancers, to process payments securely, and to send important service notifications.'
            },
            {
              title: '3. Data Sharing',
              body: 'Your profile information is visible to other users as part of the marketplace. We share data with trusted service providers (payment processors, cloud infrastructure) only as necessary to operate the platform. We may disclose data where required by law.'
            },
            {
              title: '4. Cookies',
              body: 'We use essential cookies to keep you logged in and remember your preferences. We use analytics cookies to understand how the platform is used and improve it. You can disable non-essential cookies in your browser settings.'
            },
            {
              title: '5. Data Retention',
              body: 'We retain your account data for as long as your account is active. You can request deletion of your account and associated data by contacting support@freelyst.co.uk. Some data may be retained for legal and financial compliance purposes.'
            },
            {
              title: '6. Your Rights (UK GDPR)',
              body: 'Under UK GDPR, you have the right to access the personal data we hold about you, to correct inaccurate data, to request deletion of your data, to object to certain processing, and to data portability. To exercise these rights, contact our Data Protection Officer at dpo@freelyst.co.uk.'
            },
            {
              title: '7. Security',
              body: 'We use industry-standard encryption (TLS) for data in transit and at rest. Access to personal data is restricted to authorised personnel. We conduct regular security reviews. However, no system is 100% secure — please use a strong, unique password.'
            },
            {
              title: '8. Contact',
              body: 'For privacy-related queries, contact us at privacy@freelyst.co.uk. Our registered address is: Freelyst Ltd, 123 Tech Street, London, EC1A 1BB, United Kingdom.'
            },
          ].map(section => (
            <div key={section.title}>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">{section.title}</h2>
              <p className="text-gray-600 leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
