import React from "react";
import { Link } from "react-router-dom";
import "../pages/css/userHomeComponent.css";

const OrderListItem = ({ 
  item = "List item", 
  status = "Pending", 
  orderId,
  weight,
  senderId,
  loggedInUserId,
  packageData // Pass the entire package object
}) => {

  // Convert IDs to numbers for comparison
  const senderIdNum = Number(senderId);
  const loggedInUserIdNum = Number(loggedInUserId);

  const isSender = senderIdNum === loggedInUserIdNum;
  const avatarLabel = isSender ? "Sender" : "Receiver";
  const avatarClass = isSender ? "avatar avatar-send" : "avatar avatar-receive";

  let displayText = "";
  
  if (isSender) {
    const receiverName = packageData?.receiver?.name || 
                        packageData?.receiverName || 
                        (packageData?.receiverId ? `User ${packageData.receiverId}` : "Unknown");
    
    const labAddress = packageData?.deliveryLab?.address || 
                      packageData?.deliveryLabAddress || 
                      packageData?.labAddress || 
                      "Unknown Address";
    
    displayText = `To: ${receiverName} at ${labAddress}`;
  } else {
    const senderName = packageData?.sender?.name || 
                      packageData?.senderName || 
                      (packageData?.senderId ? `User ${packageData.senderId}` : "Unknown");
    
    const labAddress = packageData?.deliveryLab?.address || 
                      packageData?.deliveryLabAddress || 
                      packageData?.labAddress || 
                      "Unknown Address";
    
    displayText = `From: ${senderName} at ${labAddress}`;
  }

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
          <span>{displayText}</span>
          {/* {weight && <small className="package-weight">{weight} kg</small>} */}
        </div>
      </div>
      <div className={`order-status ${getStatusClass(status)}`}>
        {status}
      </div>
    </Link>
  );
};

export default OrderListItem;
