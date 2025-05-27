import React, { useState } from 'react';
import './css/userRequestPackageOrderPage.css';
import AddressDropDown from '../components/addressDropdown';
import packageService from '../api/packageService'; // Import the package API

function UserRequestPackageOrder() {
    const [formData, setFormData] = useState({
        // senderId: '',
        receiverEmail: '',
        deliveryAddress: '',
        labId: '',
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

    const handleLabSelect = (lab) => {
        setFormData(prev => ({
            ...prev,
            deliveryAddress: lab.name,
            labId: lab.id
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmissionStatus(null);

        try {
            // Prepare the package data to match backend format exactly
            const packageData = {
                receiverEmail: formData.receiverEmail,
                labId: formData.labId, // This will be converted to deliveryAddressId in the service
                weight: formData.weight // This will be converted to number in the service
            };

            console.log('=== Form Submission Debug ===');
            console.log('Form data:', formData);
            console.log('Package data being sent to service:', packageData);
            console.log('Expected backend format should be:');
            console.log({
                senderId: "from token",
                receiverEmail: packageData.receiverEmail,
                deliveryAddressId: Number(packageData.labId),
                weight: Number(packageData.weight)
            });

            // Call the actual API to create the package
            const response = await packageService.createPackage(packageData);
            
            console.log('Package created successfully:', response);
            setSubmissionStatus('success');
            
            // Reset form after successful submission
            setFormData({
                receiverEmail: '',
                deliveryAddress: '',
                labId: '',
                weight: ''
            });
        } catch (error) {
            console.error('Error submitting pickup request:', error);
            setSubmissionStatus('error');
            
            // Log more details about the error for debugging
            if (error.response) {
                console.error('API Error Response:', error.response.data);
                console.error('API Error Status:', error.response.status);
            }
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
                            <label htmlFor="deliveryAddress">Delivery Lab</label>
                            <AddressDropDown onLabSelect={handleLabSelect} />
                            {formData.deliveryAddress && (
                                <p className="selected-lab">Selected: {formData.deliveryAddress}</p>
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
                        disabled={isSubmitting || !formData.labId}
                    >
                        {isSubmitting ? 'Submitting...' : 'Request Pickup'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default UserRequestPackageOrder;