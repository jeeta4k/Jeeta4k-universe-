const creatorBenefits = [
  { title: "Monetize Clips", description: "Earn from every view, tip, and premium referral." },
  { title: "Fan Subscriptions", description: "Turn followers into subscribers with exclusive content." },
  { title: "Brand Partnerships", description: "Connect with sponsors and launch paid collaborations." },
];

export default function CreatorProgram() {
  return (
    <section className="bg-[#07050f] border-t border-zinc-900 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-yellow-400">Creator Program</p>
            <h2 className="text-4xl font-bold tracking-tight">Build your brand. Earn in every stream.</h2>
            <p className="text-zinc-400 leading-8 max-w-xl">
              Join the creator economy with premium tools, revenue sharing, live gifting, and discovery boosters that help your content go viral.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 p-6">
                <p className="text-2xl font-semibold text-white">$0</p>
                <p className="mt-2 text-sm text-zinc-400">Free creator sign-up with access to basic revenue tools.</p>
              </div>
              <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 p-6">
                <p className="text-2xl font-semibold text-white">$9.99</p>
                <p className="mt-2 text-sm text-zinc-400">Premium creator upgrade for boosted reach and priority payout streams.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-zinc-800 bg-gradient-to-br from-zinc-950 via-black to-zinc-900 p-8 shadow-2xl shadow-yellow-500/10">
            <div className="space-y-6">
              {creatorBenefits.map((benefit) => (
                <div key={benefit.title} className="rounded-3xl border border-zinc-800 bg-black/50 p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">{benefit.title}</h3>
                  <p className="text-zinc-400">{benefit.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-3xl border border-purple-500/20 bg-purple-500/5 p-6 text-center">
              <p className="text-xs uppercase tracking-[0.35em] text-purple-300 mb-3">Creator Rewards</p>
              <h3 className="text-2xl font-semibold text-white mb-2">Boost your revenue with every video.</h3>
              <p className="text-sm text-zinc-400">Exclusive creator tools, promotion slots, and earnings analytics available on premium.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
