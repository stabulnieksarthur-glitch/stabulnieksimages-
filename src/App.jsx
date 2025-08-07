function PhotographerPortfolio() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <header className="p-6 flex justify-between items-center border-b border-gray-700">
        <h1 className="text-2xl font-bold">YourName Photography</h1>
        <nav className="space-x-4">
          <a href="#portfolio" className="hover:underline">Portfolio</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <section className="p-12 text-center">
        <h2 className="text-4xl font-extrabold mb-4">Capturing Moments in Motion</h2>
        <p className="text-lg max-w-xl mx-auto text-gray-300">
          I'm a sports photographer based in Georgia, passionate about freezing the most intense and emotional moments in sports. Whether it's the thrill of a goal or the intensity of a sprint, I strive to make every shot unforgettable.
        </p>
      </section>

      <section id="portfolio" className="px-6 py-12">
        <h3 className="text-3xl font-bold mb-6 text-center">Portfolio</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="aspect-video bg-gray-800 rounded-xl overflow-hidden shadow-lg"
            >
              <img
                src={`https://source.unsplash.com/random/800x600?sig=${i}&sports`}
                alt="Sports Photo"
                className="w-full h-full object-cover hover:scale-105 transition-transform"
              />
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="px-6 py-12 bg-gray-900">
        <h3 className="text-3xl font-bold mb-4 text-center">About Me</h3>
        <p className="max-w-2xl mx-auto text-center text-gray-400">
          My journey started with a camera in the stands. Now, I travel to events, tournaments, and stadiums, always looking for the next iconic shot. I work with publications, brands, and athletes to tell powerful visual stories.
        </p>
      </section>

      <section id="contact" className="px-6 py-12">
        <h3 className="text-3xl font-bold mb-4 text-center">Let's Work Together</h3>
        <p className="text-center text-gray-400 mb-6">
          Interested in a photoshoot, coverage, or collaboration? Feel free to reach out!
        </p>
        <div className="max-w-md mx-auto">
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 bg-gray-800 rounded-lg border border-gray-700 text-white"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-3 bg-gray-800 rounded-lg border border-gray-700 text-white"
            />
            <textarea
              placeholder="Message"
              rows="4"
              className="w-full p-3 bg-gray-800 rounded-lg border border-gray-700 text-white"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      <footer className="p-6 text-center text-gray-500 border-t border-gray-700">
        &copy; 2025 YourName Photography. All rights reserved.
      </footer>
    </div>
  );
}

export default function App() {
  return <PhotographerPortfolio />;
}