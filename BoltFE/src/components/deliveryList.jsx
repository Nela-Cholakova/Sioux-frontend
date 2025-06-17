import React from 'react';
import './css/deliveryList.css';
import DeliveryItem from '../components/deliveryItem';

function DeliveryList({ deliveries = [], onDeliveryClick }) {
  return (
    <div className="delivery-list">
      {deliveries.length === 0 ? (
        <div className="no-deliveries">No deliveries found</div>
      ) : (
        deliveries.map((delivery) => (
          <DeliveryItem 
            key={delivery.id} 
            delivery={delivery} 
            onClick={onDeliveryClick}
          />
        ))
      )}
    </div>
  );
}

export default DeliveryList;