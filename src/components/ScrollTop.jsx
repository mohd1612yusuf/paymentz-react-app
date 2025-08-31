import { useEffect, useRef } from "react";
import { BsArrowUp } from "react-icons/bs";

const ScrollTop = () => {
  const arrow = useRef();

  useEffect(() => {
    window.onscroll = () => {
      if (window.pageYOffset >= 180) {
        arrow.current.classList.add("show");
      } else {
        arrow.current.classList.remove("show");
      }
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="scroll-top">
      <button
        aria-label="arrow"
        className="scroll-top-button"
        onClick={scrollToTop}
        ref={arrow}
      >
        <BsArrowUp className="scroll-top-icon" />
      </button>
    </div>
  );
};

export default ScrollTop;