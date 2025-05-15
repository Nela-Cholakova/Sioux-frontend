import React from "react";
import "./css/deliveryItem.css";

const DeliveryItem = ({ delivery, onClick }) => {
  // Extract the first letter of order number for the avatar
  const avatarLetter = delivery.orderNumber ? delivery.orderNumber.charAt(0) : "D";
  
  return (
    <div className="delivery-item" onClick={() => onClick(delivery)}>
      <div className="delivery-item-left">
        <div className="delivery-avatar">{avatarLetter}</div>
        <div className="delivery-info">
          <span className="order-number">{delivery.orderNumber}</span>
          <span className="package-count">{delivery.packages?.length || 0} packages</span>
        </div>
      </div>
      <div className={`delivery-status ${delivery.status?.toLowerCase().replace(' ', '-')}`}>
        {delivery.status}
      </div>
    </div>
  );
};

export default DeliveryItem