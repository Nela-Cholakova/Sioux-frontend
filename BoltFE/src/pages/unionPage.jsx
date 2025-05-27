import React, { useEffect, useState } from "react";
import DeliveryItem from "../components/deliveryItem";
import DeliveryCard from "../components/deliveryCard";
import deliveryAPI from "../api/deliveryAPI";
import authService from "../api/authService";
import DropDownMenu from "../components/dropdownMenu";
import SearchBar from "../components/searchBar";

const UnionPage = () => {
    const [deliveries, setDeliveries] = useState([]);
    const [filteredDeliveries, setFilteredDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDeliveryId, setSelectedDeliveryId] = useState(null);
    const [user, setUser] = useState(null);
    const [selectedLab, setSelectedLab] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Get user info from token
        const decodedToken = authService.getDecodedToken();
        if (decodedToken) {
            setUser({
                id: decodedToken.id,
                role: decodedToken.role
            });
        }
    }, []);

    useEffect(() => {
        const loadDeliveries = async () => {
            if (!user) return;

            try {
                let data = [];

                if (user.role === "MANAGER") {
                    data = await deliveryAPI.getAllDeliveries();
                } else if (user.role === "DRIVER") {
                    data = await deliveryAPI.getDriverDeliveries(user.id);
                }

                const formattedData = data.map(delivery => ({
                    ...delivery,
                    status: deliveryAPI.mapStatus(delivery.status)
                }));

                setDeliveries(formattedData);
                setFilteredDeliveries(formattedData);
            } catch (error) {
                console.error("Failed to load deliveries:", error);
                setError("Failed to load deliveries. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        loadDeliveries();
    }, [user]);

    // Handle search submission
    const handleSearch = async (searchTerm) => {
        if (!searchTerm.trim()) {
            setFilteredDeliveries(deliveries);
            return;
        }

        try {
            setLoading(true);
            const data = await deliveryAPI.searchDeliveries(searchTerm);
            const formattedData = data.map(delivery => ({
                ...delivery,
                status: deliveryAPI.mapStatus(delivery.status)
            }));

            // Apply lab filter to search results if needed
            let results = formattedData;
            if (selectedLab && selectedLab.id) {
                results = formattedData.filter(delivery =>
                    delivery.lab && delivery.lab.id === selectedLab.id
                );
            }

            setFilteredDeliveries(results);
        } catch (err) {
            console.error('Error searching deliveries:', err);
            setError('Search failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Handle lab selection
    const handleLabSelect = (lab) => {
        setSelectedLab(lab);

        if (!lab || !lab.id) {
            // "All Labs" selected
            setFilteredDeliveries(deliveries);
        } else {
            // Filter deliveries by selected lab
            const filtered = deliveries.filter(delivery => {
                return delivery.lab && delivery.lab.id === lab.id;
            });

            setFilteredDeliveries(filtered);
        }
    };

    const handleDeliveryClick = (delivery) => {
        setSelectedDeliveryId(prev =>
            prev === delivery.id ? null : delivery.id
        );
    };

    // Show loading if we don't have user info yet
    if (!user) {
        return <div className="p-6">Loading user information...</div>;
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">
                {user.role === "MANAGER" ? "Manager Dashboard" : "Driver Dashboard"}
            </h1>

            {/* Only show search controls for MANAGER role */}
            {user.role === "MANAGER" && (
                <div className="search-controls">
                    <DropDownMenu onLabSelect={handleLabSelect} />
                    <SearchBar
                        placeholder="Input order serial number:"
                        onSearch={handleSearch}
                    />
                </div>
            )}

            {loading ? (
                <p>Loading deliveries...</p>
            ) : error ? (
                <div className="error">{error}</div>
            ) : filteredDeliveries.length === 0 ? (
                <p>No deliveries found.</p>
            ) : (
                <div className="flex flex-col gap-4">
                    {filteredDeliveries.map((delivery) => (
                        <div key={delivery.id}>
                            <DeliveryItem
                                delivery={delivery}
                                onClick={() => handleDeliveryClick(delivery)}
                            />
                            {selectedDeliveryId === delivery.id && (
                                <div className="mt-2 ml-4">
                                    {delivery.packages?.map((pkg, index) => (
                                        <DeliveryCard
                                            key={index}
                                            package={pkg}
                                            status={delivery.status}
                                        />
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