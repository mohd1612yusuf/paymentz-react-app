import { testimonials } from "../utils";
import { RiDoubleQuotesL } from "react-icons/ri";
import CommonTitle from "./CommonTitle";

const Testimonials = () => {
  return (
    <section id="clients" className="testimonials">
      <div>
        <CommonTitle title="What People are saying about us" />
        <p className="testimonials-description">
          Everything you need to accept card payments and grow your business
          anywhere on the planet.
        </p>
        <div className="testimonials-grid">
          {testimonials.map((item) => {
            const { id, about, image, name, title } = item;
            return (
              <div key={id} className="testimonial-card">
                <RiDoubleQuotesL className="testimonial-quote" />
                <p className="testimonial-text">
                  {about}
                </p>
                <div className="testimonial-author">
                  <img
                    src={image}
                    alt={name}
                    className="testimonial-avatar"
                  />
                  <div className="testimonial-info">
                    <h3 className="testimonial-name">{name}</h3>
                    <p className="testimonial-title">{title}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="testimonials-gradient blue__gradient"></div>
      </div>
    </section>
  );
};

export default Testimonials;