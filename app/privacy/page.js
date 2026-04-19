import Link from 'next/link'

export default function Privacy() {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-0" id="interactive-bg">
        <div className="absolute inset-0 grid-bg opacity-40"></div>
        <div className="absolute inset-0 mouse-glow"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 bg-white/40 backdrop-blur-xl border-b border-white/20">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-8 py-6">
          <Link href="/" className="text-2xl font-black text-slate-900 font-manrope antialiased tracking-tight">
            Tailored Solutions
          </Link>
          <div className="flex items-center gap-4">
            <a className="px-6 py-2.5 rounded-full liquid-glass border border-white/40 text-slate-600 font-semibold hover:bg-white/80 transition-all duration-300 text-sm" href="#">
              About Us
            </a>
            <a className="px-6 py-2.5 rounded-full liquid-glass border border-white/40 text-slate-600 font-semibold hover:bg-white/80 transition-all duration-300 text-sm" href="#">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <main className="relative min-h-screen flex flex-col items-center px-6 pt-32 pb-12 z-10">
        <div className="max-w-3xl w-full">
          <h1 className="text-4xl font-extrabold text-on-surface mb-8">Privacy Policy</h1>
          
          <div className="space-y-6 text-on-surface-variant leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">1. Introduction</h2>
              <p>
                Tailored Solutions ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">2. Information We Collect</h2>
              <p>
                We may collect information about you in a variety of ways. The information we may collect on the Site includes:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-2">
                <li>Personal identification information (name, email address, phone number, etc.)</li>
                <li>Automatically collected information (IP address, browser type, pages visited, etc.)</li>
                <li>Information from cookies and similar tracking technologies</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">3. Use of Your Information</h2>
              <p>
                Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-2">
                <li>Email you regarding updates and new features</li>
                <li>Fulfill and manage purchases or orders</li>
                <li>Generate analytics about how you use our services</li>
                <li>Provide customer support and respond to your inquiries</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">4. Disclosure of Your Information</h2>
              <p>
                We may share your information in the following situations:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-2">
                <li>By law or to protect rights, privacy, and safety</li>
                <li>With service providers who assist us in operating our website</li>
                <li>In connection with a merger, sale, or acquisition</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">5. Security of Your Information</h2>
              <p>
                We use administrative, technical, and physical security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">6. Contact Us</h2>
              <p>
                If you have questions or comments about this Privacy Policy, please contact us at privacy@tailoredsolutions.com
              </p>
            </section>
          </div>

          <Link href="/" className="inline-block mt-12 px-6 py-2.5 rounded-full bg-primary text-white font-bold hover:scale-105 transition-all duration-300">
            Back to Home
          </Link>
        </div>
      </main>

      <footer className="w-full py-12 bg-white/40 border-t border-slate-200/50 backdrop-blur-md font-manrope text-sm flex flex-col items-center px-12 relative z-10">
        <div className="font-bold text-slate-900 mb-6">
          Tailored Solutions
        </div>
        <div className="flex gap-8 items-center justify-center mb-8">
          <a className="text-slate-500 hover:text-primary transition-colors font-medium" href="/privacy">Privacy Policy</a>
          <a className="text-slate-500 hover:text-primary transition-colors font-medium" href="/terms">Terms of Service</a>
        </div>
        <div className="text-slate-400 font-medium">
          © 2024 Tailored Solutions.
        </div>
      </footer>
    </>
  )
}
