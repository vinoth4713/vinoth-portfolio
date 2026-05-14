import { motion } from "framer-motion";
import { useState } from "react";
import "./Campaigns.css";

/* META ADS */
import leadCampaign from "../assets/campaigns/lead-campaign.png";
import trafficCampaign from "../assets/campaigns/traffic-campaign.png";
import awarenessCampaign from "../assets/campaigns/awareness-campaign.png";
import messageCampaign from "../assets/campaigns/message-campaign.png";

/* ANALYTICS */
import entryAnalytics from "../assets/campaigns/entry-analytics.png";
import entryWebsite from "../assets/campaigns/entry-website.png";
import entryDashboard from "../assets/campaigns/entry-dashboard.png";

/* SEO */
import seoAudit from "../assets/campaigns/seo-audit.png";
import onpageSeo from "../assets/campaigns/onpage-seo.png";

const Campaigns = () => {

  const [preview, setPreview] = useState(null);

  /* META ADS */
  const campaigns = [
    {
      title: "Lead Generation Campaign",
      desc: "Generated qualified booking leads using highly optimized Meta lead campaigns and audience targeting.",
      img: leadCampaign,
    },

    {
      title: "Website Traffic Campaign",
      desc: "Drove high-quality website traffic through optimized ad creatives and conversion-focused targeting.",
      img: trafficCampaign,
    },

    {
      title: "Brand Awareness Campaign",
      desc: "Executed awareness campaigns to improve brand visibility, reach, and audience engagement.",
      img: awarenessCampaign,
    },

    {
      title: "WhatsApp Messaging Campaign",
      desc: "Generated customer conversations and inquiries through WhatsApp marketing campaigns.",
      img: messageCampaign,
    },
  ];

  /* ANALYTICS */
  const analytics = [
    {
      title: "Entry+ Website",
      desc: "Promoted the Entry+ platform website showcasing restaurant partnerships and membership features.",
      img: entryWebsite,
    },

    {
      title: "Dashboard Analytics",
      desc: "Tracked user growth, subscriptions, restaurant onboarding, and booking activity across the platform.",
      img: entryDashboard,
    },

    {
      title: "User Activity Analytics",
      desc: "Monitored user acquisition, website engagement, and booking performance metrics.",
      img: entryAnalytics,
    },
  ];

  /* SEO */
  const seo = [
    {
      title: "SEO Audit & Health Score",
      desc: "Improved technical SEO performance and website optimization through structured audits.",
      img: seoAudit,
    },

    {
      title: "On-Page SEO Optimization",
      desc: "Optimized metadata, keyword structure, content hierarchy, and website SEO elements.",
      img: onpageSeo,
    },
  ];

  /* CARD RENDER */
  const renderCards = (items) =>
    items.map((item, index) => (
      <motion.div
        key={index}
        className="campaign-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
        whileHover={{ y: -8 }}
        onClick={() => setPreview(item.img)}
      >

        <img src={item.img} alt={item.title} />

        <div className="campaign-info">

          <h3>{item.title}</h3>

          <p>{item.desc}</p>

        </div>

      </motion.div>
    ));

  return (
    <section className="campaigns" id="campaigns">

      {/* GLOW */}
      <div className="campaign-glow"></div>

      <div className="campaign-container">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2>Campaigns & Results</h2>

          <p className="campaign-subtext">
            Real campaign executions, platform analytics,
            and SEO optimization projects showcasing
            performance-driven digital marketing strategies.
          </p>

        </motion.div>

        {/* META ADS */}
        <h4 className="campaign-category">
          Meta Ads Performance
        </h4>

        <div className="campaign-grid">
          {renderCards(campaigns)}
        </div>

        {/* ANALYTICS */}
        <h4 className="campaign-category">
          Platform Analytics
        </h4>

        <div className="campaign-grid">
          {renderCards(analytics)}
        </div>

        {/* SEO */}
        <h4 className="campaign-category">
          SEO Optimization
        </h4>

        <div className="campaign-grid">
          {renderCards(seo)}
        </div>

      </div>

      {/* IMAGE PREVIEW */}
      {preview && (
        <div
          className="image-preview"
          onClick={() => setPreview(null)}
        >
          <img src={preview} alt="preview" />
        </div>
      )}

    </section>
  );
};

export default Campaigns;