import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import OrderListItem from "../components/orderListItem";
import { getUserPackages } from "../api/packageServices";
import "../pages/css/userHomeComponent.css"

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

  const combinedOrders = [
    ...(userPackages?.sentPackages || []),
    ...(userPackages?.receivedPackages || [])
  ];

  return (
    <div className="user-home-container">
      <div className="page-header">
        <h1>Track Your Orders</h1>
        <Link to="/user/request-package" className="request-button">Request Sending Order</Link>
      </div>

      {loading ? (
        <div className="loading">Loading orders...</div>
      ) : (
        <div className="order-list-container">
          <div className="order-list-header">
            <h2>My Orders</h2>
          </div>

          <div className="order-list">
            {combinedOrders.length > 0 ? (
              combinedOrders.map((order) => (
                <OrderListItem
                  key={order.id}
                  name={order.receiver?.name?.charAt(0) || "?"}
                  item={order.deliveryAddress}
                  status={order.status || "-"}
                  orderId={order.id}
                />
              ))
            ) : (
              <div className="no-orders">No orders found.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserHomePage;
