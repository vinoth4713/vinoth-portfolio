import { motion } from "framer-motion";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">

      {/* Background Glow */}
      <div className="about-glow"></div>

      <div className="about-container">

        {/* HEADER */}
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2>About Me</h2>

          <p>
            Results-driven Digital Marketing Executive with 1.5+ years
            of experience in performance marketing, paid advertising,
            SEO, and growth strategy. Skilled in creating data-driven
            campaigns that generate quality leads, improve conversions,
            and drive measurable business growth.
          </p>

          <span>
            🎓 BE — Computer Science Engineering | Anna University
          </span>

        </motion.div>

        {/* CARDS */}
        <div className="about-highlights">

          <motion.div
            className="highlight-card"
            whileHover={{ y: -8 }}
          >
            <h4>Performance Marketing</h4>

            <p>
              Meta Ads, Google Ads, LinkedIn Ads,
              Lead Generation Funnels &
              Conversion Optimization.
            </p>
          </motion.div>

          <motion.div
            className="highlight-card"
            whileHover={{ y: -8 }}
          >
            <h4>SEO & Growth Optimization</h4>

            <p>
              On-page SEO, Off-page SEO,
              Keyword Strategy, Technical
              Improvements & Ranking Growth.
            </p>
          </motion.div>

          <motion.div
            className="highlight-card"
            whileHover={{ y: -8 }}
          >
            <h4>Marketing Strategy & Scaling</h4>

            <p>
              Audience Targeting, Funnel Planning,
              Budget Optimization &
              ROI-Driven Campaign Execution.
            </p>
          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default About;