function Hero() {
  return (
    <section className="min-h-[90vh] bg-black text-white flex items-center">
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-pink-500 text-lg mb-3">
          👋 Hi, I'm
        </p>

        <h1 className="text-6xl font-extrabold leading-tight">
          Tooba <br />
          Istkar
        </h1>

        <h2 className="text-2xl text-zinc-400 mt-5">
          Data Analyst • Data Scientist
        </h2>

        <p className="text-zinc-400 mt-8 max-w-xl leading-8">
          I enjoy transforming raw data into meaningful insights using
          SQL, Python, machine learning, and data visualization. I'm
          passionate about solving real-world problems through analytics.
        </p>

        <div className="mt-10 flex gap-5">
          <button className="bg-pink-500 hover:bg-pink-400 transition px-6 py-3 rounded-lg font-semibold">
            View Projects
          </button>

          <button className="border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition px-6 py-3 rounded-lg font-semibold">
            Download Resume
          </button>
        </div>

      </div>
    </section>
  );
}

export default Hero;