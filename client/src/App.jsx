import { useState } from 'react';
/* eslint-disable-next-line no-unused-vars */
import CrimeSelector from './components/CrimeSelector.jsx';
/* eslint-disable-next-line no-unused-vars */
import DisplayCrime from './components/DisplayCrime.jsx';
import './App.css';
/* eslint-disable-next-line no-unused-vars */
import DisplaySelector from './components/map_view/DisplaySelector.jsx';
/* eslint-disable-next-line no-unused-vars */
import FilterSelector from './components/map_view/FilterSelector.jsx';
/* eslint-disable-next-line no-unused-vars */
import Map from './components/map_view/Map.jsx';
import MapView from './components/map_view/MapView.jsx';

function App() {
  /* eslint-disable-next-line no-unused-vars */
  const [crime, setCrime] = useState(null);

  return (
    <>
      {/* <h1>Crime Data</h1>
      <CrimeSelector setCrime={setCrime} />
      {crime && <DisplayCrime {...crime} />} */}
      <div id="content">
        <MapView />
      </div>
      {/* <footer>
        Developed by: April Katsaros and Nikita Sheptukhin
      </footer> */}
    </>
  );
}

export default App;
