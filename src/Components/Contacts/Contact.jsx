import React from "react";
import "./Contact.css";
import { MdPhone, MdEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { GoLocation } from "react-icons/go";

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        {/* Left side - contact info */}
        <div className="contact-info fade-in delay-1">
          <h2> Contact Me</h2>
          <p>
            If you’d like to get in touch, feel free to use any of the methods
            below or send me a message through the form.
          </p>
          <ul>
            <li>
              <MdPhone className="contact-icon" /> +91 6392488639
            </li>
            <li>
              <MdEmail className="contact-icon" />
              <a href="mailto:onkardheemate@gmail.com">
                onkardheemate@gmail.com
              </a>
            </li>
            <li>
              <FaLinkedin className="contact-icon" />
              <a
                href="https://www.linkedin.com/in/onkardheemate-profile"
                target="_blank"
                rel="noopener noreferrer"
              >
                onkardheemate-profile
              </a>
            </li>
            <li>
              <GoLocation className="contact-icon" />
              Kunal Iconia, Mamurdi, PimpriChinchwad, Maharashtra 412101
            </li>
          </ul>
        </div>

        {/* Right side - contact form */}
        <div className="contact-form fade-in delay-2">
          <h2>Send a Message</h2>
          <form>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="Your Name" required />

            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Your Email" required />

            <label htmlFor="message">Description</label>
            <textarea
              id="message"
              placeholder="Your Message"
              rows="6"
              required
            ></textarea>

            <button type="submit" className="btn-submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
