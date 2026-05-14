import { motion } from "framer-motion";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact" id="contact">

      {/* GLOW */}
      <div className="contact-glow"></div>

      <div className="contact-container">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2>Let’s Connect</h2>

          <p className="contact-subtext">
            Open to Digital Marketing opportunities,
            performance marketing roles, and growth-focused
            projects. Available for immediate joining.
          </p>

        </motion.div>

        {/* GRID */}
        <div className="contact-grid">

          <motion.div
            className="contact-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <h3>Email</h3>

            <p>
              vinoth.natesan147@gmail.com
            </p>
          </motion.div>

          <motion.div
            className="contact-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <h3>Phone</h3>

            <p>
              +91 7094595795
            </p>
          </motion.div>

          <motion.div
            className="contact-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <h3>Location</h3>

            <p>
              Bangalore, India
            </p>
          </motion.div>

          <motion.div
            className="contact-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <h3>LinkedIn</h3>

            <p>
              linkedin.com/in/vinothn
            </p>
          </motion.div>

        </div>

        {/* BUTTONS */}
        <div className="contact-buttons">

          <motion.a
            href="/Vinoth-CV.pdf"
            download
            className="contact-btn primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download CV
          </motion.a>

          <motion.a
            href="mailto:vinoth.natesan147@gmail.com"
            className="contact-btn secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Hire Me
          </motion.a>

        </div>

      </div>

    </section>
  );
};

export default Contact; 