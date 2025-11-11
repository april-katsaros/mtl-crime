import { useState } from 'react';
import DisplaySelector from './DisplaySelector.jsx';
import FilterSelector from './FilterSelector.jsx';
import Map from './Map.jsx';

function MapView() {
  const [display, setDisplay] = useState('');
  const [displayLocation, setDisplayLocation] = useState(false);
  const [filters, setFilters] = useState([]);

  function handleFilterChange(event) {
    if (event.target.checked) {
      setFilters([...filters, event.target.value]);
    } else {
      filters.pop(event.target.value);
      setFilters(filters);
    }
  }
  console.log(filters);

  
  return (
    <>
      <main>
        <Map display={display} displayLocation={displayLocation} filters={filters} />
      </main>
      <aside>
        <DisplaySelector setDisplay={setDisplay} setDisplayLocation={setDisplayLocation} />
        <FilterSelector handleFilterChange={handleFilterChange} />
      </aside>
    </>
  );
}

export default MapView;