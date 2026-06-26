export default function Hero() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-3xl mb-10">
      
      <img
        src="/hero.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

      <div className="absolute bottom-10 left-10">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
          JEETA4K ORIGINAL
        </h1>

        <p className="text-gray-300 max-w-xl mb-5">
          The cinematic universe built for creators, athletes, and viral storytellers.
        </p>

        <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition">
          ▶ Watch Now
        </button>
      </div>
    </div>
  );
}
