import React from "react";
import "../pages/css/userHomeComponent.css";

const OrderListItem = ({ name = "A", item = "List item", status = "-" }) => {
  return (
    <div className="order-list-item">
      <div className="order-left">
        <div className="avatar">{name}</div>
        <span>{item}</span>
      </div>
      <div className="order-status">{status}</div>
    </div>
  );
};

export default OrderListItem;
