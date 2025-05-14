import React from "react";
import "../components/css/userHomeComponent.css"
import OrderListItem from "../components/orderListItem";

const userHomePage = () => {
  const orders = new Array(9).fill("List item");

  return (
    <div className="user-home-container">
      <div className="header">
        <button className="back-button">◁ Back</button>
        <h1>Track Your Order</h1>
        <button className="send-request-btn">Request Sending Order</button>
      </div>

      <div className="order-list-container">
        <div className="order-list-header">
          <h2>My Orders</h2>
          <h2>Status</h2>
        </div>

        <div className="order-list">
          {orders.map((item, index) => (
            <OrderListItem key={index} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default userHomePage;