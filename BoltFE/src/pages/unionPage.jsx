import React, { useEffect, useState } from "react";
import DeliveryItem from "../components/deliveryItem";
import DeliveryCard from "../components/deliveryCard";
import deliveryAPI from "../api/deliveryAPI";

const UnionPage = ({ user: incomingUser }) => {
    const user = incomingUser || {
        id: 1,
        role: "DRIVER"
    };

    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDeliveryId, setSelectedDeliveryId] = useState(null);

    useEffect(() => {
        const loadDeliveries = async () => {
            try {
                let data = [];

                if (user.role === "MANAGER") {
                    data = await deliveryAPI.getAllDeliveries();
                } else if (user.role === "DRIVER") {
                    data = await deliveryAPI.getDriverDeliveries(user.id);
                }

                setDeliveries(data);
            } catch (error) {
                console.error("Failed to load deliveries:", error);
            } finally {
                setLoading(false);
            }
        };

        loadDeliveries();
    }, [user]);

    const handleDeliveryClick = (delivery) => {
        setSelectedDeliveryId(prev =>
            prev === delivery.id ? null : delivery.id
        );
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">
                {user.role === "MANAGER" ? "Manager Dashboard" : "Driver Dashboard"}
            </h1>

            {loading ? (
                <p>Loading deliveries...</p>
            ) : deliveries.length === 0 ? (
                <p>No deliveries found.</p>
            ) : (
                <div className="flex flex-col gap-4">
                    {deliveries.map((delivery) => (
                        <div key={delivery.id}>
                            <DeliveryItem
                                delivery={delivery}
                                onClick={() => handleDeliveryClick(delivery)}
                            />
                            {selectedDeliveryId === delivery.id && (
                                <div className="mt-2 ml-4">
                                    {delivery.packages?.map((pkg, index) => (
                                        <DeliveryCard key={index} package={pkg} status={delivery.status} />
                                    ))}

                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UnionPage;