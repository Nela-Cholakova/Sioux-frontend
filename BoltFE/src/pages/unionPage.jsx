import React, { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import DeliveryItem from "../components/deliveryItem";
import DeliveryCard from "../components/deliveryCard";
import deliveryAPI from "../api/deliveryAPI";
import packageAPI from "../api/packageAPI";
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
    const location = useLocation();

    const hasUpdatedPackage = useRef(false); // <- prevents repeated updates

    useEffect(() => {
        const decodedToken = authService.getDecodedToken();
        if (decodedToken) {
            setUser({
                id: decodedToken.id,
                role: decodedToken.role
            });
        }
    }, []);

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
                status: deliveryAPI.mapStatus(delivery.status),
                packages: delivery.packages?.map(pkg => ({
                    ...pkg,
                    status: deliveryAPI.mapStatus(pkg.status)
                })) || []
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

    useEffect(() => {
        loadDeliveries();
    }, [user]);

    useEffect(() => {
        const handlePackageIdParam = async () => {
            const queryParams = new URLSearchParams(location.search);
            const packageId = queryParams.get('packageId');

            if (packageId && !hasUpdatedPackage.current) {
                hasUpdatedPackage.current = true;

                try {
                    setLoading(true);

                    const deliveryWithPackage = deliveries.find(d =>
                        d.packages?.some(p => p.id.toString() === packageId)
                    );

                    if (deliveryWithPackage) {
                        const targetPackage = deliveryWithPackage.packages.find(p => p.id.toString() === packageId);

                        if (targetPackage) {
                            // Fix: Change false to true for reverse operation
                            await packageAPI.updatePackageStatus(
                                packageId,
                                targetPackage.status,
                                false // Changed from false to true for reverse
                            );

                            await loadDeliveries();

                            // Optional: Remove packageId from URL after use
                            window.history.replaceState({}, document.title, window.location.pathname);
                        } else {
                            setError(`Package ${packageId} not found in delivery.`);
                        }
                    } else {
                        setError(`Package ${packageId} not found in current deliveries.`);
                    }
                } catch (error) {
                    console.error("Failed to reverse package status:", error);
                    setError("Failed to reverse package status. Please try again.");
                } finally {
                    setLoading(false);
                }
            }
        };

        if (deliveries.length > 0) {
            handlePackageIdParam();
        }
    }, [location.search, deliveries]);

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

    const handleLabSelect = (lab) => {
        setSelectedLab(lab);

        if (!lab || !lab.id) {
            setFilteredDeliveries(deliveries);
        } else {
            const filtered = deliveries.filter(delivery =>
                delivery.lab && delivery.lab.id === lab.id
            );

            setFilteredDeliveries(filtered);
        }
    };

    const handleDeliveryClick = (delivery) => {
        setSelectedDeliveryId(prev =>
            prev === delivery.id ? null : delivery.id
        );
    };

    if (!user) {
        return <div className="p-6">Loading user information...</div>;
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">
                {user.role === "MANAGER" ? "Manager Dashboard" : "Driver Dashboard"}
            </h1>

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
                                            status={pkg.status}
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
