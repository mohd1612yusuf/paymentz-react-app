const CommonButton = ({ btnText }) => {
  return (
    <button type="button" className="common-button bg-blue-gradient">
      <a href="https://naseemkhan.vercel.app/" target="_blank">
        {btnText}
      </a>
    </button>
  );
};

export default CommonButton;
