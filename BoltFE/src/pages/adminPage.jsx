import React from 'react';
import DropDownMenu from "../components/dropdownMenu"
import SearchBar from "../components/searchBar"
import DeliveryList from "../components/deliveryList"
import './css/AdminPage.css';

function AdminPage() {
  return (
    <div className="admin-page">
      <div className="search-controls">
        <DropDownMenu />
        <SearchBar placeholder="Input order serial number:" />
      </div>
      <h1>Deliveries:</h1>
      <DeliveryList />
    </div>
  );
}

export default AdminPage;