export default function NeuralBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(128,0,255,0.4),transparent_70%)] animate-pulse"></div>

      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="pulseLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>

        {[...Array(12)].map((_, i) => (
          <line
            key={i}
            x1={Math.random() * 100 + "%"}
            y1={Math.random() * 100 + "%"}
            x2={Math.random() * 100 + "%"}
            y2={Math.random() * 100 + "%"}
            stroke="url(#pulseLine)"
            strokeWidth="1"
            className="animate-[pulseLine_3s_ease-in-out_infinite]"
          />
        ))}
      </svg>
    </div>
  );
}
