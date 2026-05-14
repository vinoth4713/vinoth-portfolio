import { motion } from "framer-motion";
import "./Skills.css";

const Skills = () => {
  return (
    <section className="skills" id="skills">

      {/* Background Glow */}
      <div className="skills-glow"></div>

      <motion.div
        className="skills-container"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2>Skills</h2>

        <p className="skills-subtext">
          Combining marketing expertise with technical development skills to build
          high-converting digital experiences and scalable growth strategies.
        </p>

        <div className="skills-grid">

          {/* Performance Marketing */}
          <motion.div className={`skill-card animate`} whileHover={{ y: -10 }}>
            <h3>Performance Marketing</h3>
            <ul>
              <li>Meta Ads (Facebook & Instagram)</li>
              <li>Google Ads</li>
              <li>LinkedIn Ads</li>
              <li>WhatsApp Marketing</li>
              <li>Lead Generation Funnels</li>
            </ul>
          </motion.div>

          {/* SEO */}
          <motion.div className={`skill-card animate`} whileHover={{ y: -10 }}>
            <h3>SEO & Analytics</h3>
            <ul>
              <li>On-Page SEO</li>
              <li>Off-Page SEO</li>
              <li>Keyword Research</li>
              <li>Google Analytics</li>
              <li>Search Console</li>
            </ul>
          </motion.div>

          {/* Tools */}
          <motion.div className={`skill-card animate`} whileHover={{ y: -10 }}>
            <h3>Marketing Tools</h3>
            <ul>
              <li>Meta Business Manager</li>
              <li>Google Ads Manager</li>
              <li>Canva</li>
              <li>SEMrush / Ahrefs</li>
              <li>WordPress</li>
            </ul>
          </motion.div>

          {/* Frontend */}
          <motion.div className={`skill-card animate`} whileHover={{ y: -10 }}>
            <h3>Frontend Development</h3>
            <ul>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>React.js</li>
              <li>Responsive Design</li>
            </ul>
          </motion.div>

          {/* Strategy */}
          <motion.div className={`skill-card animate`} whileHover={{ y: -10 }}>
            <h3>Strategy & Growth</h3>
            <ul>
              <li>Audience Targeting</li>
              <li>Funnel Strategy</li>
              <li>Budget Optimization</li>
              <li>Campaign Scaling</li>
              <li>Conversion Optimization</li>
            </ul>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};

export default Skills;

