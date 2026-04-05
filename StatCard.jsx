const StatCard = ({ title, amount, colorClass }) => (
  <div className="col-md-4">
    <div className={`card p-3 mb-3 border-0 shadow-sm bg-${colorClass} text-white`}>
      <h6 className="text-uppercase small fw-bold">{title}</h6>
      <h3 className="mb-0">₹{amount.toLocaleString()}</h3>
    </div>
  </div>
);

export default StatCard;