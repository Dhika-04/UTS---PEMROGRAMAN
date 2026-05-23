import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      className="h-screen bg-cover bg-center relative overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba')",
      }}
    >

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>

      <div className="relative z-10 h-full flex items-center">

        <div className="max-w-7xl mx-auto px-6">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black max-w-3xl leading-tight"
          >
            Discover The World of Cinema
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-300 text-lg max-w-2xl mt-6"
          >
            Explore trending movies, top rated films, and cinematic masterpieces from around the world.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="mt-8 bg-red-600 hover:bg-red-700 transition-all duration-300 px-8 py-4 rounded-xl font-semibold shadow-lg shadow-red-500/30"
          >
            Explore Movies
          </motion.button>

        </div>

      </div>
    </section>
  );
}

export default Hero;