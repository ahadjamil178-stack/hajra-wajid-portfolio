import { motion } from "framer-motion";
import PortfolioContent from "../data/PortfolioContent";
import "../styles/Contact.css";

export default function Contact() {
  const { contact } = PortfolioContent;

  const EmailIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2-2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );

  const PhoneIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
    </svg>
  );

  const LocationIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );

  const AvailabilityIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        {/* Contact Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="contact-header"
        >
          <span className="section-tag">{contact.tag}</span>

          <h2 className="section-title">
            {contact.title}{" "}
            <span className="highlight">
              {contact.titleHighlight}
            </span>
          </h2>

          <p className="section-subtitle">
            {contact.description}
          </p>
        </motion.div>

        {/* Contact Information */}
        <div className="contact-grid">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="contact-info"
          >

            {/* Email */}
            <div className="info-item">
              <span className="info-icon">
                <EmailIcon />
              </span>

              <div>
                <h4>Email</h4>
                <p>hajrawajid085@gmail.com</p>
              </div>
            </div>

            {/* Contact Number */}
            <div className="info-item">
              <span className="info-icon">
                <PhoneIcon />
              </span>

              <div>
                <h4>Contact</h4>
                <p>+923155316269</p>
              </div>
            </div>

            {/* Location */}
            <div className="info-item">
              <span className="info-icon">
                <LocationIcon />
              </span>

              <div>
                <h4>Location</h4>
                <p>Remote / Worldwide</p>
              </div>
            </div>

            {/* Availability */}
            <div className="info-item">
              <span className="info-icon">
                <AvailabilityIcon />
              </span>

              <div>
                <h4>Availability</h4>
                <p>Open to work</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="social-links">
              <h4>Explore my full collection of designs on Instagram & Facebook</h4>

              <div className="social-grid">
                {contact.social.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    whileHover={{
                      scale: 1.1,
                      y: -3,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                    }}
                  >
                    <img
                      src={social.icon}
                      alt={social.name}
                      className="social-icon"
                      width="24"
                      height="24"
                    />

                    <span className="social-name">
                      {social.name}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}