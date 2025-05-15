// components/DeliveryList.jsx
import React from 'react';
import './DeliveryList.css';

function DeliveryList() {
  const deliveries = [
    { id: 1, orderNumber: "ORD-2024-001", status: "Pending" },
    { id: 2, orderNumber: "ORD-2024-002", status: "In Transit" },
    { id: 3, orderNumber: "ORD-2024-003", status: "Delivered" },
    { id: 4, orderNumber: "ORD-2024-004", status: "Pending" },
    { id: 5, orderNumber: "ORD-2024-005", status: "In Transit" },
    { id: 6, orderNumber: "ORD-2024-006", status: "Delivered" }
  ];

  return (
    <div className="delivery-list">
      {deliveries.map((delivery) => (
        <div key={delivery.id} className="delivery-item">
          <span className="order-number">{delivery.orderNumber}</span>
          <span className={`status ${delivery.status.toLowerCase().replace(' ', '-')}`}>
            {delivery.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export default DeliveryList;