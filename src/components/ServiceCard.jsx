import { BiLogoEbay, BiLogoVisa, BiLogoWix } from "react-icons/bi";
import { IoLogoDropbox, IoLogoPlaystation } from "react-icons/io";
import { TbBrandMeta, TbBrandHbo } from "react-icons/tb";
import CommonTitle from "./CommonTitle";
import CommonButton from "./CommonButton";

const ServiceCard = () => {
  return (
    <section className="service-card">
      <div className="service-card-container">
        <div className="brands-logo">
          <BiLogoEbay />
          <TbBrandHbo />
          <BiLogoVisa />
          <TbBrandMeta />
          <BiLogoWix />
          <IoLogoDropbox />
          <IoLogoPlaystation />
        </div>

        <div className="service-cta bg-black-gradient-2">
          <div>
            <CommonTitle title="Let's try our service now!" />
            <p className="service-cta-content">
              Everything you need to accept card payments and grow your business
              anywhere on the planet. Get Started
            </p>
          </div>
          <div>
            <CommonButton btnText="get started" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceCard;