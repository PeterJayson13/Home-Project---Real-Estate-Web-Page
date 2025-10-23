import React, { useState } from 'react';
import Dropdown from './Dropdown'
import TextInput from './TextInput';
import '../styles/SearchListing.css';

const SearchListingSection = () => {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  return (
    <div className="modern-search-wrapper">
      <h2 className="modern-search-header">Find Your Dream Home</h2>

      <div className="main-search-bar">
        <TextInput 
          label="Location or Keyword" 
          placeholder="e.g., New York, 3 beds, near park" 
          hideLabel={true}
        />
        <button 
          className="toggle-filters-button" 
          onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
        >
          {showAdvancedFilters ? 'Hide Filters ▲' : 'More Filters ▼'}
        </button>
        <button className="primary-search-button">
          SEARCH
        </button>
      </div>

      <div className={`advanced-filters-section ${showAdvancedFilters ? 'show' : ''}`}>
        <div className="filter-grid">
          <Dropdown label="Property Type" options={['Any Type', 'House', 'Condo', 'Townhouse', 'Land']} />
          <Dropdown label="Bedrooms" options={['Any', '1+', '2+', '3+', '4+']} />
          <Dropdown label="Bathrooms" options={['Any', '1+', '2+', '3+']} />
          <TextInput label="Min Price" placeholder="No Min" />
          <TextInput label="Max Price" placeholder="No Max" />
          <Dropdown label="Sort By" options={['Newest', 'Price (High to Low)', 'Price (Low to High)', 'Popularity']} />
        </div>
      </div>
    </div>
  );
};

export default SearchListingSection;