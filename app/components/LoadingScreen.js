import NeuralBackground from "./NeuralBackground";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50">
      {/* Neural Network Background */}
      <NeuralBackground />

      {/* Spinning Core */}
      <div className="w-32 h-32 border-4 border-purple-500 rounded-full animate-spin mb-10"></div>

      {/* AI Strength Bars with Labels */}
      <div className="flex flex-col gap-6 mb-10">
        {/* Engine A */}
        <div>
          <p className="text-xs text-zinc-400 mb-1 tracking-widest">
            ENGINE A — PATTERN RECOGNITION
          </p>
          <div className="w-72 h-3 bg-zinc-800 rounded">
            <div className="h-full bg-blue-500 animate-[grow_2s_ease-in-out_infinite]"></div>
          </div>
        </div>

        {/* Engine B */}
        <div>
          <p className="text-xs text-zinc-400 mb-1 tracking-widest">
            ENGINE B — ARCHIVE DEEP SCAN
          </p>
          <div className="w-72 h-3 bg-zinc-800 rounded">
            <div className="h-full bg-green-500 animate-[grow_3s_ease-in-out_infinite]"></div>
          </div>
        </div>

        {/* Engine C */}
        <div>
          <p className="text-xs text-zinc-400 mb-1 tracking-widest">
            ENGINE C — NARRATIVE RECONSTRUCTION
          </p>
          <div className="w-72 h-3 bg-zinc-800 rounded">
            <div className="h-full bg-red-500 animate-[grow_4s_ease-in-out_infinite]"></div>
          </div>
        </div>
      </div>

      {/* Encrypted Text */}
      <p className="text-purple-300 text-sm tracking-widest animate-pulse">
        MULTI‑AI FUSION IN PROGRESS…
      </p>
    </div>
  );
}
