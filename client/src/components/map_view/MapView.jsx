<<<<<<< HEAD
/* eslint-disable @stylistic/max-len */
import { useState } from 'react';
=======
import { use, useState } from 'react';
>>>>>>> e5d2b6d (remove buttons when filtering)
import DisplaySelector from './DisplaySelector.jsx';
import FilterSelector from './FilterSelector.jsx';
import Map from './Map.jsx';

function MapView({id}) {
  const [displayLocation, setDisplayLocation] = useState(false);
  const [filter, setFilter] = useState('');
  const [points, setPoints] = useState([]);

  function handleFilterChange(e) {
    if (e) {
      setFilter(e.value);
      fetchPoints(setPoints, e.value);
    }
<<<<<<< HEAD
    setFilter(e.value);
=======
    setFilter(e);
>>>>>>> e5d2b6d (remove buttons when filtering)
  }

  async function fetchPoints(setPoints, filter) {
    try {
      const pointsResponse = await fetch(`/api/v1/crimes/neighbourhood/${encodeURI(filter)}`);
      if (!pointsResponse.ok) {
        throw new Error('Error: ', pointsResponse.status);
      }
      const pointsJson = await pointsResponse.json();
      setPoints(prev => {
        const newPoints = pointsJson.crimes || [];
        return JSON.stringify(prev) !== JSON.stringify(newPoints) ? newPoints : prev;
      });
    } catch (error) {
      console.error(error.message);
    }
  }

  return (
    <section className="mapView" id={id}>
      <h2>Crimes in a map</h2>
      <MapViewDescription />
      <div className="mapFlex">
        <main>
          <Map displayLocation={displayLocation} filter={filter} points={points} setPoints={setPoints}/>
        </main>
        <aside>
          <DisplaySelector setDisplayLocation={setDisplayLocation} />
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