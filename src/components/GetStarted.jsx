import { HiMiniArrowUpRight } from "react-icons/hi2";

const GetStarted = () => {
  return (
    <a href="#features" className="get-started">
      <div className="get-started-inner">
        <p className="get-started-text text-gradient">
          <span>
            get <HiMiniArrowUpRight className="arrow-icon" />
          </span>
          started
        </p>
      </div>
    </a>
  );
};

export default GetStarted;
