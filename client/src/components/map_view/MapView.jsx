/* eslint-disable @stylistic/max-len */
import { useState } from 'react';
import DisplaySelector from './DisplaySelector.jsx';
import FilterSelector from './FilterSelector.jsx';
import Map from './Map.jsx';

function MapView({id}) {
  const [display, setDisplay] = useState('');
  const [displayLocation, setDisplayLocation] = useState(false);
  let  [filters, setFilters] = useState([]);
  console.log(filters);
  function handleFilterChange(event) {
    if (event.target.checked) {
      setFilters([...filters, { [event.target.name] : event.target.value}]);
    } else {
      // filters out values that match the event.target value
      filters = filters.filter(item => item[event.target.name] !== event.target.value);
      setFilters(filters);
    }
  }
  return (
    <section className="mapView" id={id}>
      <h2>Crimes in a map</h2>
      <MapViewDescription />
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

function MapViewDescription() {
  return (
    <div id="map-view">
      <p>
        The Map View provides an interactive visualization of Montreal&apos;s crime data from 2020 to 2021. Users can explore different neighbourhoods, postal codes, and cities to see where crimes occurred and the types of incidents reported.
      </p>
      <p>
        By using the map, you can:
      </p>
      <ul>
        <li>Identify areas with higher or lower crime rates</li>
        <li>Filter by crime type, year, or location</li>
        <li>Compare patterns across different neighbourhoods</li>
        <li>Gain a spatial understanding of safety across the city</li>
      </ul>
      <p>
        The Map View complements the charts and overview sections by giving a visual, location-based perspective on crime distribution, helping residents and visitors make informed decisions about safety.
      </p>
    </div>
  );
}

export default MapView;