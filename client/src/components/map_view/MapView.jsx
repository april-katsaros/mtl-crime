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
  
  return (
    <>
      <main>
<<<<<<< HEAD
        <Map display={display} displayLocation={displayLocation} filters={filters} />
      </main>
      <aside>
        <DisplaySelector setDisplay={setDisplay} setDisplayLocation={setDisplayLocation} />
        <FilterSelector handleFilterChange={handleFilterChange} />
=======
        <Map display={display} displayLocation={displayLocation} />
      </main>
      <aside>
        <DisplaySelector setDisplay={setDisplay} setDisplayLocation={setDisplayLocation} />
        <FilterSelector />
>>>>>>> 576a0e5 (format code to please eslint)
      </aside>
    </>
  );
}

export default MapView;