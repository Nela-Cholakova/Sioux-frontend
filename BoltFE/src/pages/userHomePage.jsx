import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import OrderListItem from "../components/orderListItem";
import { getUserPackages } from "../api/packageServices";
import packageService from "../api/packageService";
import "../pages/css/userHomeComponent.css";
import authService from "../api/authService";

const UserHomePage = () => {
  const [userPackages, setUserPackages] = useState(null);
  const [detailedPackages, setDetailedPackages] = useState([]);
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
          console.log('getUserPackages result:', result);
          setUserPackages(result);

          const allPackages = [
            ...(result.sentPackages || []),
            ...(result.receivedPackages || [])
          ];

          const detailedPackagesPromises = allPackages.map(async (pkg) => {
            try {
              const detailedPkg = await packageService.getPackage(pkg.id);
              return detailedPkg;
            } catch (error) {
              console.error(`Failed to fetch detailed info for package ${pkg.id}:`, error);
              return pkg;
            }
          });

          const detailedPackagesData = await Promise.all(detailedPackagesPromises);
          setDetailedPackages(detailedPackagesData);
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
            {detailedPackages.length > 0 ? (
              detailedPackages.map((order) => {
                console.log('Detailed order structure:', order);
                
                const isSentPackage = userPackages?.sentPackages?.some(pkg => pkg.id === order.id) || false;
                const senderId = isSentPackage ? loggedInUserId : order.senderId;

                return (
                  <OrderListItem
                    key={order.id}
                    item={order.deliveryLab?.name || order.deliveryLabName || "Unknown Location"}
                    status={order.status || "-"}
                    orderId={order.id}
                    weight={order.weight}
                    senderId={senderId}
                    loggedInUserId={loggedInUserId}
                    packageData={order}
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
