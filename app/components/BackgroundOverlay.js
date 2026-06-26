export default function BackgroundOverlay() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">

      {/* Deep gradient base */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0015] to-black opacity-90" />

      {/* Animated pulse layer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(177,18,38,0.15),transparent_70%)] animate-pulse-slow" />

      {/* Moving texture layer */}
      <div className="absolute inset-0 bg-[url('/forbidden-texture.png')] bg-cover bg-center opacity-20 mix-blend-overlay animate-drift" />
    </div>
  );
}
