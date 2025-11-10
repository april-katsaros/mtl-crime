import { useState } from 'react';
import DisplaySelector from './DisplaySelector.jsx';
import FilterSelector from './FilterSelector.jsx';
import Map from './Map.jsx'

function MapView() {
  const [display, setDisplay] = useState("");
  const [displayLocation, setDisplayLocation] = useState(false);
  return (
    <>
        <main>
          <Map display={display} displayLocation={displayLocation} />
        </main>
        <aside>
          <DisplaySelector setDisplay={setDisplay} setDisplayLocation={setDisplayLocation} />
          <FilterSelector />
        </aside>
    </>
  );
}

export default MapView;
