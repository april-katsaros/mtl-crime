import { useState } from 'react';
import CrimeSelector from './components/CrimeSelector.jsx';
import DisplayCrime from './components/DisplayCrime.jsx';
import './App.css';
import DisplaySelector from './components/DisplaySelector.jsx';
import FilterSelector from './components/FilterSelector.jsx';
import Map from './components/Map.jsx'
import MapView from './components/MapView.jsx'

function App() {
  const [crime, setCrime] = useState(null);

  return (
    <>
      {/* <h1>Crime Data</h1>
      <CrimeSelector setCrime={setCrime} />
      {crime && <DisplayCrime {...crime} />} */}
      <div id="content">
        <MapView />
      </div>
      <footer>
        Developed by: April Katsaros and Nikita Sheptukhin
      </footer>
    </>
  );
}

export default App;
