import { footerLinks } from "../utils";
import { SiGithub, SiLinkedin, SiUpwork, SiFreelancer } from "react-icons/si";
import { TbBrandFiverr } from "react-icons/tb";

const SocialMedia = ({ icon, name, link }) => {
  return (
    <a href={link} className="social-icon">
      <span className="social-media-icon">
        {icon}
      </span>
      <span className="social-name">
        {name}
      </span>
    </a>
  );
};

const Footer = () => {
  const date = new Date().getFullYear();
  return (
    <section className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <h2>PaymentZ</h2>
          <p>
            A new way to make the payments easy, reliable and secure.
          </p>
        </div>
        <div className="footer-links">
          {footerLinks.map((item, index) => (
            <div key={index} className="footer-section">
              <h3>{item.title}</h3>
              <ul>
                {item.links.map((link, index) => (
                  <a key={index} href={link.link} target="_blank">
                    <li>
                      {link.name}
                    </li>
                  </a>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          Copyright Ⓒ {date} Mohammad Yusuf. All Rights Reserved.
        </p>
        <div>
          <div className="footer-social">
            <SocialMedia
              icon={<SiGithub />}
              name="github"
              link="https://github.com/mohd1612yusuf"
            />
            <SocialMedia
              icon={<SiLinkedin />}
              name="linkedin"
              link="https://www.linkedin.com/in/mohd1612yusuf"
            />
            <SocialMedia
              icon={<TbBrandFiverr />}
              name="fiverr"
              link="#"
            />
            <SocialMedia
              icon={<SiUpwork />}
              name="upWork"
              link="#"
            />
            <SocialMedia
              icon={<SiFreelancer />}
              name="freelancer"
              link="#"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;