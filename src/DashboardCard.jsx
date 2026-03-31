import React from "react";

const DashboardCard = ({ title, value, description, children }) => {
  return (
    <div className="card">
      <h4>{title}</h4>
      <h2>{value}</h2>
      <p>{description}</p>

      <div className="card-extra">
        {children}
      </div>
    </div>
  );
};

export default DashboardCard;