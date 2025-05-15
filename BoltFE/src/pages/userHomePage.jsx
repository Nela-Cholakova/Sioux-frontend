import React, { useEffect, useState } from "react";
import OrderListItem from "../components/orderListItem";
import { getUserPackages } from "../api/packageServices";
import "../components/css/userHomeComponent.css";

const UserHomePage = () => {
  const userId = 5; // TODO: store userId upon logging in instead of hardcoding.
  const [userPackages, setUserPackages] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPackages() {
      const result = await getUserPackages(userId);
      if (result) {
        setUserPackages(result);
      }
      setLoading(false);
    }

    fetchPackages();
  }, [userId]);

  if (loading) return <p>Loading orders...</p>;

  const combinedOrders = [
    ...(userPackages?.sentPackages || []),
    ...(userPackages?.receivedPackages || [])
  ];

  console.log("Combined Orders:", combinedOrders);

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
          {combinedOrders.length > 0 ? (
            combinedOrders.map((order) => (
              <OrderListItem
                key={order.id}
                name={order.receiver?.name?.charAt(0) || "?"}
                item={order.deliveryAddress}
                status={order.status || "-"}
              />
            ))
          ) : (
            <p>No orders found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserHomePage;
