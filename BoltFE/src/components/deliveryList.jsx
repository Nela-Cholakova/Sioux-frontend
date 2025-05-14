import React from 'react';
import './css/deliveryList.css';

function DeliveryList({ deliveries = [] }) {
  return (
    <div className="delivery-list">
      {deliveries.length === 0 ? (
        <div className="no-deliveries">No deliveries found</div>
      ) : (
        deliveries.map((delivery) => (
          <div key={delivery.id} className="delivery-item">
            <span className="order-number">{delivery.orderNumber}</span>
            <span className={`status ${delivery.status.toLowerCase().replace(' ', '-')}`}>
              {delivery.status}
            </span>
          </div>
        ))
      )}
    </div>
  );
}

export default DeliveryList;