'use client';

import { MainLayout } from '@/components/MainLayout';

export default function About() {
  return (
    <MainLayout activeWorld="about">
      <div className="min-h-screen forbidden-bg px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Top hero with profile */}
          <div className="flex items-center gap-8 mb-10">
            <div
              className="w-40 h-40 rounded-[24px] border-[4px] border-forbidden-crimson flex items-center justify-center text-5xl text-white"
              style={{
                boxShadow: '0 8px 30px rgba(139, 0, 46, 0.45), 0 0 24px rgba(199, 21, 133, 0.18) inset',
                background: 'linear-gradient(135deg, rgba(120,9,80,0.65), rgba(20,10,40,0.6))',
              }}
              aria-hidden="true"
            >
              <span className="text-6xl">🎭</span>
            </div>

            <div>
              <h1 className="text-4xl lg:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-forbidden-crimson to-forbidden-purple mb-2">
                About Jeeta4K
              </h1>
              <p className="text-gray-300 max-w-xl">
                A creator-first universe built to protect expression, preserve ownership, and return value
                to the people who make the world meaningful — creators like you.
              </p>
            </div>
          </div>

          {/* Sections: Vision / Mission / Commitment */}
          <div className="space-y-10">
            <section>
              <h3 className="text-2xl font-semibold text-forbidden-crimson mb-3">The Vision</h3>
              <p className="text-gray-300 leading-relaxed">
                I built Jeeta4K because I grew tired of watching creators poured into platforms that
                slowly took their voice away. This started as a small, personal project and has
                become a promise: to build a place where creators can grow without asking for
                permission, where community comes before corporate priorities, and where creativity
                is honored with real ownership.
              </p>
            </section>

            <section>
              <h3 className="text-2xl font-semibold text-forbidden-crimson mb-3">The Mission</h3>
              <p className="text-gray-300 leading-relaxed mb-3">
                Our mission is simple: empower creators with tools, fair monetization, and a
                platform that values authenticity. We design features to amplify your work — from
                transparent tip flows to creator-controlled distribution — so your audience truly
                belongs to you.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Creator-first means every decision is filtered through: does this help the
                creator? If the answer is no, we rethink it.
              </p>
            </section>

            <section>
              <h3 className="text-2xl font-semibold text-forbidden-crimson mb-3">The Commitment</h3>
              <p className="text-gray-300 leading-relaxed">
                We stand firmly against censorship. Creators should not be silenced for exploring
                hard topics or sharing lived experience. While safety and lawfulness are
                respected, we reject suppression driven by opaque algorithmic choices. Jeeta4K is a
                platform that listens, defends creative expression, and returns control to the
                people who deserve it most — the creators.
              </p>
            </section>
          </div>

          {/* PayPal donation form */}
          <div className="mt-12 p-6 rounded-lg border border-forbidden-purple/30 bg-gradient-to-br from-black/40 to-forbidden-dark/30">
            <h3 className="text-2xl font-semibold text-vault-gold mb-2">Support the Mission</h3>
            <p className="text-gray-300 mb-4">
              If Jeeta4K resonates with you, your support helps pay for development, hosting,
              and creator rewards. Every donation gets us closer to better tools and a stronger
              creator economy.
            </p>

            <form action="https://www.paypal.com/donate" method="post" target="_blank" className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <input type="hidden" name="cmd" value="_donations" />
              <input type="hidden" name="business" value="jeeta4k@gmail.com" />
              <input type="hidden" name="item_name" value="Support Jeeta4K Universe" />

              <button
                type="submit"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-lg text-lg font-semibold text-black bg-gradient-to-r from-forbidden-crimson to-forbidden-purple hover:scale-105 transition-transform shadow-[0_8px_30px_rgba(199,21,133,0.22)]"
              >
                💝 Leave a Tip via PayPal
              </button>

              <p className="text-sm text-gray-400 max-w-md">
                Thank you — contributions go straight to platform development and creator
                initiatives. You can also join our community to help shape the roadmap.
              </p>
            </form>
          </div>

          {/* Social Links */}
          <div className="mt-10 border-t border-forbidden-purple/20 pt-6">
            <h3 className="text-xl font-semibold text-white mb-3">Connect</h3>
            <div className="flex flex-wrap gap-4">
              <a href="https://twitter.com/" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg border border-transparent hover:border-forbidden-crimson transition-colors bg-gradient-to-r from-black/40 to-transparent hover:from-forbidden-purple/10">
                🐦 Twitter
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg border border-transparent hover:border-forbidden-crimson transition-colors bg-gradient-to-r from-black/40 to-transparent hover:from-forbidden-purple/10">
                ▶️ YouTube
              </a>
              <a href="https://discord.gg/" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg border border-transparent hover:border-forbidden-crimson transition-colors bg-gradient-to-r from-black/40 to-transparent hover:from-forbidden-purple/10">
                💬 Discord
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg border border-transparent hover:border-forbidden-crimson transition-colors bg-gradient-to-r from-black/40 to-transparent hover:from-forbidden-purple/10">
                📸 Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
