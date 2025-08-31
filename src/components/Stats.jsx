const Stats = ({ number, title }) => {
  return (
    <div className="stats">
      <span className="stats-number">
        {number}+
      </span>
      <span className="text-gradient stats-title">{title}</span>
    </div>
  );
};

export default Stats;
