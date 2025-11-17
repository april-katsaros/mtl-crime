import { useState } from 'react';
import DisplaySelector from './DisplaySelector.jsx';
import FilterSelector from './FilterSelector.jsx';
import Map from './Map.jsx';
import './MapView.css';

function MapView({id}) {
  const [display, setDisplay] = useState('');
  const [displayLocation, setDisplayLocation] = useState(false);
  const [filters, setFilters] = useState([]);

  function handleFilterChange(event) {
    if (event.target.matches('option') || event.target.checked) {
      setFilters([...filters, event.target.value]);
    } else {
      filters.pop(event.target.value);
      setFilters(filters);
    }
  }
  return (
    <section className="mapView" id={id}>
      <h2>Crimes in a map</h2>
      <div className="mapFlex">
        <main>
          <Map display={display} displayLocation={displayLocation} filters={filters}/>
        </main>
        <aside>
          <DisplaySelector setDisplay={setDisplay} setDisplayLocation={setDisplayLocation} />
          <FilterSelector handleFilterChange={handleFilterChange} />
        </aside>
      </div>
    </section>
  );
}

export default MapView;