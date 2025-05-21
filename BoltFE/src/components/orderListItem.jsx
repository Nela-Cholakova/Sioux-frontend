import React from "react";
import { Link } from "react-router-dom";
import "../pages/css/userHomeComponent.css";

const OrderListItem = ({ 
  name = "0", 
  item = "List item", 
  status = "Pending", 
  orderId,
  weight
}) => {
  // Map status to appropriate class name
  const getStatusClass = (status) => {
    if (!status) return "";
    
    status = status.toLowerCase();
    if (status.includes("pending")) return "pending";
    if (status.includes("transit") || status.includes("progress")) return "in-transit";
    if (status.includes("delivered") || status.includes("completed")) return "delivered";
    return "";
  };

  // Make sure we always have a valid link
  const trackingLink = `/user/tracking/${orderId || 1}`;

  return (
    <Link to={trackingLink} className="order-list-item">
      <div className="order-left">
        <div className="avatar">{name}</div>
        <div className="item-details">
          <span>{item}</span>
          {weight && <small className="package-weight">{weight}</small>}
        </div>
      </div>
      <div className={`order-status ${getStatusClass(status)}`}>
        {status}
      </div>
    </Link>
  );
};

export default OrderListItem;
