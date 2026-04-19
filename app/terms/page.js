import Link from 'next/link'

export default function Terms() {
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
          <h1 className="text-4xl font-extrabold text-on-surface mb-8">Terms of Service</h1>
          
          <div className="space-y-6 text-on-surface-variant leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">1. Agreement to Terms</h2>
              <p>
                By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">2. Use License</h2>
              <p>
                Permission is granted to temporarily download one copy of the materials (information or software) on Tailored Solutions' website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-2">
                <li>Modifying or copying the materials</li>
                <li>Using the materials for any commercial purpose or for any public display</li>
                <li>Attempting to decompile or reverse engineer any software contained on the website</li>
                <li>Removing any copyright or other proprietary notations from the materials</li>
                <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">3. Disclaimer</h2>
              <p>
                The materials on Tailored Solutions' website are provided on an 'as is' basis. Tailored Solutions makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">4. Limitations</h2>
              <p>
                In no event shall Tailored Solutions or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Tailored Solutions' website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">5. Accuracy of Materials</h2>
              <p>
                The materials appearing on Tailored Solutions' website could include technical, typographical, or photographic errors. Tailored Solutions does not warrant that any of the materials on its website are accurate, complete, or current. Tailored Solutions may make changes to the materials contained on its website at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">6. Links</h2>
              <p>
                Tailored Solutions has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Tailored Solutions of the site. Use of any such linked website is at the user's own risk.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">7. Modifications</h2>
              <p>
                Tailored Solutions may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-on-surface mb-3">8. Governing Law</h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of the United States, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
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
