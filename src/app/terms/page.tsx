export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-gray-500 mb-10">Last updated: January 2025</p>

        <div className="card p-8 space-y-8">
          {[
            {
              title: '1. Acceptance of Terms',
              body: 'By accessing or using Freelyst, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use the platform. Freelyst is operated by Freelyst Ltd, registered in England and Wales.'
            },
            {
              title: '2. Account Registration',
              body: 'You must be at least 18 years old to create an account. You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account. You must provide accurate information and keep it up to date.'
            },
            {
              title: '3. Freelancer Obligations',
              body: 'Freelancers must provide services as described in their proposals, communicate professionally, deliver work by agreed deadlines, and ensure they have the legal right to perform the services offered. Freelancers are independent contractors, not employees of Freelyst.'
            },
            {
              title: '4. Client Obligations',
              body: 'Clients must provide clear and accurate project descriptions, respond to freelancer communications in a timely manner, pay agreed amounts for completed work, and provide feedback honestly. Posting fraudulent or misleading job listings is prohibited.'
            },
            {
              title: '5. Prohibited Conduct',
              body: 'You may not use Freelyst to engage in illegal activities, post false or misleading information, harass or abuse other users, attempt to circumvent platform fees by arranging off-platform payments, create fake reviews, or interfere with the platform\'s operation.'
            },
            {
              title: '6. Fees & Payments',
              body: 'Freelyst charges a service fee on completed contracts. Fees are clearly disclosed before any transaction is finalised. Payments are processed securely through our payment provider. Freelyst is not responsible for disputes arising from off-platform transactions.'
            },
            {
              title: '7. Intellectual Property',
              body: 'Work created by freelancers for clients under a contract becomes the property of the client upon full payment, unless otherwise agreed. Freelancers retain ownership of their pre-existing materials and tools.'
            },
            {
              title: '8. Dispute Resolution',
              body: 'In the event of a dispute, parties should first attempt to resolve the matter directly. If unresolved, Freelyst may offer mediation. These terms are governed by English law, and disputes are subject to the exclusive jurisdiction of the courts of England and Wales.'
            },
            {
              title: '9. Limitation of Liability',
              body: 'Freelyst acts as an intermediary between clients and freelancers and is not party to any contract between them. We are not liable for the quality, legality, or delivery of services. Our total liability is limited to the fees paid to us in the relevant transaction.'
            },
            {
              title: '10. Changes to Terms',
              body: 'We may update these terms from time to time. Material changes will be notified by email. Continued use of the platform after notification constitutes acceptance of the new terms.'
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
