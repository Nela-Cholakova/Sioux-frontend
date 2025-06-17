import React, { useState, useEffect } from 'react';
import './css/userRequestPackageOrderPage.css';
import AddressDropDown from '../components/addressDropdown';
import packageService from '../api/packageService';
import authService from '../api/authService';

function UserRequestPackageOrder() {
    // Remove senderEmail from formData since it's handled in the background
    const [formData, setFormData] = useState({
        receiverEmail: '',
        sendingLabId: '',
        sendingLabName: '',
        deliveryLabId: '',
        deliveryLabName: '',
        weight: ''
    });
    const [submissionStatus, setSubmissionStatus] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSendingLabSelect = (lab) => {
        setFormData(prev => ({
            ...prev,
            sendingLabId: lab.id,
            sendingLabName: lab.name
        }));
    };

    const handleDeliveryLabSelect = (lab) => {
        setFormData(prev => ({
            ...prev,
            deliveryLabId: lab.id,
            deliveryLabName: lab.name
        }));
    };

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
    setSubmissionStatus(null);

    if (!formData.receiverEmail ||
        !formData.sendingLabId ||
        !formData.deliveryLabId ||
        !formData.weight
    ) {
        setSubmissionStatus('error');
        setIsSubmitting(false);
        alert('Please fill in all fields.');
        return;
    }

    try {
        // Get current user's ID from token
        const decodedToken = authService.getDecodedToken();
        if (!decodedToken?.id) {
            throw new Error('Unable to get user information. Please login again.');
        }

        const packageData = {
            senderId: decodedToken.id, // Changed from senderEmail to senderId
            receiverEmail: formData.receiverEmail,
            sendingLabId: Number(formData.sendingLabId),
            deliveryAddressId: Number(formData.deliveryLabId),
            weight: Number(formData.weight)
        };

        console.log('Submitting package data:', packageData); // Debug log

        await packageService.createPackage(packageData);
        setSubmissionStatus('success');
        setFormData({
            receiverEmail: '',
            sendingLabId: '',
            sendingLabName: '',
            deliveryLabId: '',
            deliveryLabName: '',
            weight: ''
        });
    } catch (error) {
        console.error('Error submitting pickup request:', error);
        setSubmissionStatus('error');
        alert(error.message || 'Failed to create package. Please try again.');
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
                            <label htmlFor="receiverEmail">Receiver Email</label>
                            <input
                                type="email"
                                id="receiverEmail"
                                name="receiverEmail"
                                value={formData.receiverEmail}
                                onChange={handleChange}
                                required
                                placeholder="Receiver's user Email"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="sendingLabId">Sending Lab</label>
                            <AddressDropDown onLabSelect={handleSendingLabSelect} />
                            {formData.sendingLabName && (
                                <p className="selected-lab">Selected: {formData.sendingLabName}</p>
                            )}
                        </div>
                        <div className="form-group">
                            <label htmlFor="deliveryLabId">Delivery Lab</label>
                            <AddressDropDown onLabSelect={handleDeliveryLabSelect} />
                            {formData.deliveryLabName && (
                                <p className="selected-lab">Selected: {formData.deliveryLabName}</p>
                            )}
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
                        disabled={
                            isSubmitting ||
                            !formData.receiverEmail ||
                            !formData.sendingLabId ||
                            !formData.deliveryLabId ||
                            !formData.weight
                        }
                    >
                        {isSubmitting ? 'Submitting...' : 'Request Pickup'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default UserRequestPackageOrder;