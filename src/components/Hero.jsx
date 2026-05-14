import { motion } from "framer-motion";
import "./Hero.css";
import profile from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* Purple Glow Background */}
      <div className="hero-purple-glow"></div>

      <div className="hero-container">

        {/* LEFT SIDE TEXT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>Vinoth N</h1>

          <h2>Digital Marketing Executive</h2>

          <p>
            I build performance-driven marketing campaigns that generate leads,
            increase brand visibility, and deliver measurable results.
          </p>

          <div className="hero-buttons">

            {/* Skills Button */}
            <motion.a
              href="#skills"
              className="primary-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Skills
            </motion.a>

            {/* Download CV Button */}
            <motion.a
              href="/Vinoth-CV.pdf"
              download
              className="secondary-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download CV
            </motion.a>

          </div>
        </motion.div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img src={profile} alt="Vinoth" />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
