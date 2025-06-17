import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import OrderListItem from "../components/orderListItem";
import { getUserPackages } from "../api/packageServices";
import "../pages/css/userHomeComponent.css";
import authService from "../api/authService";

const UserHomePage = () => {
  const [userPackages, setUserPackages] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loggedInUserId, setLoggedInUserId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const decodedToken = authService.getDecodedToken();

      if (decodedToken?.id != null) {
        const id = decodedToken.id;
        setLoggedInUserId(id);

        const result = await getUserPackages(id);
        if (result) {
          setUserPackages(result);
        } else {
          console.error("Failed to fetch packages or no data returned");
        }
      } else {
        console.error("User ID not found in token");
      }

      setLoading(false);
    };

    fetchData();
  }, []);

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
              combinedOrders.map((order) => {
                // For sent packages, the sender is the logged-in user
                const isSentPackage = userPackages.sentPackages.some(pkg => pkg.id === order.id);
                const senderId = isSentPackage ? loggedInUserId : order.senderId;

                // Use the correct field from getUserPackages API response
                const deliveryLocation = order.deliveryLabAddress || 'Unknown Location';

                return (
                  <OrderListItem
                    key={order.id}
                    item={deliveryLocation}
                    status={order.status || "-"}
                    orderId={order.id}
                    senderId={senderId}
                    loggedInUserId={loggedInUserId}
                  />
                );
              })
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
