"use client";

import { motion } from "motion/react";
import { Shield, Lock, Eye, FileText, Server, UserCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="pt-24 pb-32 bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center p-3 bg-blue-100 text-blue-700 rounded-2xl mb-6 shadow-sm"
          >
            <Shield className="h-8 w-8" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Privacy Policy
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-500 max-w-2xl mx-auto"
          >
            Effective Date: {currentDate}
          </motion.p>
        </div>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200/60 prose prose-slate max-w-none hover:shadow-md transition-shadow duration-300"
        >
          <p className="lead text-xl text-slate-600 mb-8 border-b border-slate-100 pb-8">
            At <strong>Shop Internet Online</strong>, protecting your privacy and personal data is a top priority. This Privacy Policy details how we handle, collect, secure, and use the information you share with us when navigating our website and utilizing our services. By using our platform, you consent to the practices outlined in this document.
          </p>

          <div className="space-y-12">
            
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <UserCheck className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">1. Information We Collect</h2>
              </div>
              <div className="pl-12">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Information You Provide</h3>
                <p className="text-slate-600 mb-4">When you use our services, you may voluntarily share personal details with us, such as:</p>
                <ul className="list-disc pl-5 text-slate-600 space-y-1 mb-6">
                  <li>Full Name</li>
                  <li>Email Address</li>
                  <li>Telephone Number</li>
                  <li>Mailing Address</li>
                  <li>ZIP or Postal Code (crucial for finding local providers)</li>
                </ul>

                <h3 className="text-lg font-semibold text-slate-800 mb-2">Automatically Collected Data</h3>
                <p className="text-slate-600 mb-4">To ensure our website runs smoothly and to improve your experience, we automatically gather certain technical information when you visit:</p>
                <ul className="list-disc pl-5 text-slate-600 space-y-1">
                  <li>IP Address and device identifiers</li>
                  <li>Browser type and operating system</li>
                  <li>Pages navigated and time spent on our site</li>
                  <li>Referral sources and interaction metrics</li>
                </ul>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                  <Server className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">2. How We Utilize Your Data</h2>
              </div>
              <div className="pl-12 text-slate-600 space-y-4">
                <p>We leverage the gathered information to deliver a seamless and efficient experience:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Service Delivery:</strong> To help you accurately compare internet and TV providers in your area based on your ZIP code.</li>
                  <li><strong>Improvement:</strong> To analyze website performance and enhance user interface and experience.</li>
                  <li><strong>Communication:</strong> To respond to your inquiries, provide customer support, and send relevant updates or promotional offers.</li>
                  <li><strong>Security:</strong> To maintain the integrity of our platform and prevent fraudulent or unauthorized activities.</li>
                </ul>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
                  <Eye className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">3. Cookies and Tracking Mechanisms</h2>
              </div>
              <div className="pl-12 text-slate-600 space-y-4">
                <p>
                  To provide a tailored experience, we use cookies, web beacons, and similar tracking technologies. These tools help us remember your preferences, understand website traffic patterns, and optimize performance.
                </p>
                <p>
                  You maintain control over these technologies and can adjust your browser settings to refuse cookies, though doing so may limit the functionality of certain website features.
                </p>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
                  <FileText className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">4. Information Sharing and Disclosure</h2>
              </div>
              <div className="pl-12 text-slate-600 space-y-4">
                <p>
                  We respect your data and <strong>do not sell</strong> your personal information to third parties.
                </p>
                <p>However, we may share information under the following circumstances:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Trusted Partners:</strong> With service providers who assist us in operating our website, conducting our business, or serving our users, provided they agree to keep this information confidential.</li>
                  <li><strong>Legal Compliance:</strong> When disclosure is necessary to comply with legal obligations, enforce our site policies, or protect ours or others&apos; rights, property, or safety.</li>
                </ul>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-cyan-50 text-cyan-600 rounded-lg">
                  <Lock className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 m-0">5. Protecting Your Information</h2>
              </div>
              <div className="pl-12 text-slate-600 space-y-4">
                <p>
                  We employ robust industry-standard administrative, technical, and physical security measures to safeguard your personal information against unauthorized access, alteration, or disclosure. Despite our rigorous efforts, please be aware that no electronic transmission or storage method is 100% secure.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4 border-t border-slate-100 pt-8 mt-4">6. Third-Party Links</h2>
              <p className="text-slate-600 mb-6">
                Our platform may feature links to external websites, such as internet service providers or partners. Please note that we are not responsible for the privacy practices or content of these third-party sites. We strongly encourage you to review their respective privacy policies upon visiting.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Children&apos;s Privacy</h2>
              <p className="text-slate-600 mb-6">
                Our services are strictly intended for users who are 18 years of age or older. We do not knowingly collect or solicit personal information from children under 13. If we discover that we have collected such data, we will promptly delete it.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Your Rights and Controls</h2>
              <p className="text-slate-600 mb-6">
                You have the right to access, modify, or request the deletion of your personal information held by us. To exercise these rights, please contact our support team. Please note that we may retain certain data as required by law or for legitimate business records.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Changes to This Policy</h2>
              <p className="text-slate-600 mb-6">
                We reserve the right to modify this Privacy Policy periodically to reflect changes in our practices or regulatory requirements. Any updates will be posted on this page, and the &quot;Effective Date&quot; at the top will be appropriately amended.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Contact Information</h2>
              <p className="text-slate-600">
                If you have any inquiries, concerns, or requests regarding this Privacy Policy or our data practices, we are here to help. Please reach out to us via the contact page on our website.
              </p>
            </section>

          </div>
        </motion.div>

      </div>
    </div>
  );
}
