import React from "react";
import { Link } from "react-router-dom";
import "../pages/css/userHomeComponent.css";

const OrderListItem = ({ 
  item = "List item", 
  status = "Pending", 
  orderId,
  weight,
  senderId,
  loggedInUserId
}) => {

  // Convert IDs to numbers for comparison
  const senderIdNum = Number(senderId);
  const loggedInUserIdNum = Number(loggedInUserId);

  const isSender = senderIdNum === loggedInUserIdNum;
  const avatarLabel = isSender ? "S" : "R";
  const avatarClass = isSender ? "avatar avatar-send" : "avatar avatar-receive";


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
        <div className={avatarClass}>{avatarLabel}</div>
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
