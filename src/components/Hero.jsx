import { discount, robot } from "../assets";
import GetStarted from "./GetStarted";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-discount bg-discount-gradient">
          <img src={discount} alt="discount" />
          <p>
            20% <span className="dim-text">Discount For</span>{" "}
            1 Month <span className="dim-text">Account</span>
          </p>
        </div>

        <div className="hero-title-container">
          <h1 className="hero-title">
            The Next <br />{" "}
            <span className="text-gradient">Generation</span>{" "}
            <br /> Payment{" "}
            <br />
            Method.
          </h1>
          <div className="hero-get-started">
            <GetStarted />
          </div>
        </div>

        <p className="hero-description">
          Our team of experts uses a methodology to identify the credit cards
          most likely to fit your needs. We examine annual percentage rates,
          annual fees.
        </p>
      </div>

      <div className="hero-image-container">
        <img src={robot} alt="robot" className="hero-image" />
        <div className="hero-gradient-1 pink__gradient"></div>
        <div className="hero-gradient-2 white__gradient"></div>
        <div className="hero-gradient-3 blue__gradient"></div>

        <div className="hero-get-started-mobile">
          <GetStarted />
        </div>
      </div>
    </section>
  );
};

export default Hero;
