import React, { useState } from 'react';
import './css/userRequestPackageOrderPage.css';

function UserRequestPackageOrder() {
    const [formData, setFormData] = useState({
        senderId: '',
        receiverId: '',
        deliveryAddress: '',
        weight: ''
    });
    const [submissionStatus, setSubmissionStatus] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Convert weight to number
            const requestData = {
                ...formData,
                senderId: Number(formData.senderId),
                receiverId: Number(formData.receiverId),
                weight: Number(formData.weight)
            };

            // In a real app, you would call your API here
            // await pickupAPI.createPickupRequest(requestData);

            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            setSubmissionStatus('success');
            setFormData({
                senderId: '',
                receiverId: '',
                deliveryAddress: '',
                weight: ''
            });
        } catch (error) {
            console.error('Error submitting pickup request:', error);
            setSubmissionStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="request-package-page">
            <div className="page-header">
                <h1>Package Pickup Request</h1>
            </div>
            
            <div className="request-container">
                <p className="page-description">
                    Fill out this form to request a package pickup. A courier will be notified to collect your package.
                </p>

                {submissionStatus === 'success' && (
                    <div className="alert success">
                        Your pickup request has been submitted successfully!
                    </div>
                )}

                {submissionStatus === 'error' && (
                    <div className="alert error">
                        There was an error submitting your request. Please try again.
                    </div>
                )}

                <form onSubmit={handleSubmit} className="pickup-form">
                    <div className="form-section">
                        <h2>Package Information</h2>
                        <div className="form-group">
                            <label htmlFor="senderId">Sender ID</label>
                            <input
                                type="number"
                                id="senderId"
                                name="senderId"
                                value={formData.senderId}
                                onChange={handleChange}
                                required
                                min="1"
                                placeholder="Your user ID"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="receiverId">Receiver ID</label>
                            <input
                                type="number"
                                id="receiverId"
                                name="receiverId"
                                value={formData.receiverId}
                                onChange={handleChange}
                                required
                                min="1"
                                placeholder="Receiver's user ID"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="deliveryAddress">Delivery Address</label>
                            <textarea
                                id="deliveryAddress"
                                name="deliveryAddress"
                                value={formData.deliveryAddress}
                                onChange={handleChange}
                                required
                                rows="3"
                                placeholder="Full delivery address"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="weight">Weight (kg)</label>
                            <input
                                type="number"
                                id="weight"
                                name="weight"
                                value={formData.weight}
                                onChange={handleChange}
                                required
                                min="0.1"
                                step="0.1"
                                placeholder="Package weight in kilograms"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="submit-button"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Submitting...' : 'Request Pickup'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default UserRequestPackageOrder;