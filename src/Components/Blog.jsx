// src/Components/Blog.jsx
import { motion } from "framer-motion";

function Blog() {
  // Animation variants
  const container = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-100 p-10"
      initial="hidden"
      animate="visible"
      variants={container}
    >
      {/* Blog Header */}
      <motion.h1
        className="text-4xl font-extrabold text-center text-amber-800 mb-10"
        variants={item}
      >
        📰 Our Latest Blog Posts
      </motion.h1>

      {/* Blog Grid */}
      <motion.div
        className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 max-w-7xl mx-auto"
        variants={container}
      >
        {/* Blog Card 1 */}
        <motion.div
          className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          variants={item}
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="https://images.unsplash.com/photo-1515165562835-c4c9e0c7b72b"
            alt="E-commerce tips"
            className="w-full h-48 object-cover"
          />
          <div className="p-5">
            <h2 className="text-2xl font-semibold text-amber-700 mb-2">
              10 Tips to Boost Your Online Store
            </h2>
            <p className="text-gray-600 text-sm mb-4">
              Learn the top strategies for increasing sales and improving customer engagement in your e-commerce business.
            </p>
            <button className="bg-amber-600 text-white px-4 py-2 rounded hover:bg-amber-700 transition-all">
              Read More
            </button>
          </div>
        </motion.div>

        {/* Blog Card 2 */}
        <motion.div
          className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          variants={item}
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="https://images.unsplash.com/photo-1585386959984-a4155223164b"
            alt="Product photography"
            className="w-full h-48 object-cover"
          />
          <div className="p-5">
            <h2 className="text-2xl font-semibold text-amber-700 mb-2">
              The Art of Product Photography
            </h2>
            <p className="text-gray-600 text-sm mb-4">
              Discover how to take stunning product photos that attract buyers and build brand trust.
            </p>
            <button className="bg-amber-600 text-white px-4 py-2 rounded hover:bg-amber-700 transition-all">
              Read More
            </button>
          </div>
        </motion.div>

        {/* Blog Card 3 */}
        <motion.div
          className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          variants={item}
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="https://images.unsplash.com/photo-1503602642458-232111445657"
            alt="Customer experience"
            className="w-full h-48 object-cover"
          />
          <div className="p-5">
            <h2 className="text-2xl font-semibold text-amber-700 mb-2">
              How to Improve Customer Experience
            </h2>
            <p className="text-gray-600 text-sm mb-4">
              Providing great service is key in e-commerce. Here’s how to delight your customers at every step.
            </p>
            <button className="bg-amber-600 text-white px-4 py-2 rounded hover:bg-amber-700 transition-all">
              Read More
            </button>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default Blog;
