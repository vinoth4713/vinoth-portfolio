import { motion } from "framer-motion";
import "./Experience.css";

const Experience = () => {
  return (
    <section className="experience" id="experience">

      {/* Background Glow */}
      <div className="exp-glow"></div>

      <div className="experience-container">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2>Experience</h2>

          <p className="exp-subtext">
            Hands-on experience in performance marketing,
            paid advertising, SEO optimization, and
            lead generation campaigns across hospitality
            and business-focused brands.
          </p>

        </motion.div>

        {/* GRID */}
        <div className="exp-grid">

          {/* CARD 1 */}
          <motion.div
            className="exp-card"
            whileHover={{ y: -8 }}
          >

            <h3>Digital Marketing Executive</h3>

            <div className="exp-company">
              Vistaara Pvt. Ltd
            </div>

            <div className="exp-date">
              Sep 2025 – April 2026
            </div>

            <ul>
              <li>
                Managed Meta, Google, and LinkedIn
                ad campaigns with performance optimization
              </li>

              <li>
                Executed WhatsApp lead generation campaigns
                and automation strategies
              </li>

              <li>
                Improved SEO rankings and website visibility
                through optimization
              </li>

              <li>
                Optimized Google Business Profile
                for local conversions
              </li>

              <li>
                Analyzed campaign data to improve
                lead quality and performance
              </li>
            </ul>

          </motion.div>

          {/* CARD 2 */}
          <motion.div
            className="exp-card"
            whileHover={{ y: -8 }}
          >

            <h3>Digital Marketing Executive</h3>

            <div className="exp-company">
              Buildingghar
            </div>

            <div className="exp-date">
              Sep 2024 – Aug 2025
            </div>

            <ul>
              <li>
                Executed social media marketing campaigns
                and brand promotions
              </li>

              <li>
                Managed Meta Ads and Google Ads campaigns
                with budget optimization
              </li>

              <li>
                Conducted keyword research,
                competitor analysis, and backlink strategies
              </li>

              <li>
                Designed marketing creatives
                and promotional materials
              </li>

              <li>
                Generated leads through targeted
                paid advertising campaigns
              </li>
            </ul>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Experience; 