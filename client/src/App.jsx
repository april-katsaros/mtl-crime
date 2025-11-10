import { useState } from 'react';
import CrimeSelector from './components/CrimeSelector.jsx';
import DisplayCrime from './components/DisplayCrime.jsx';
import './App.css';
import DisplaySelector from './components/DisplaySelector.jsx';
import FilterSelector from './components/FilterSelector.jsx';
import Map from './components/Map.jsx'

function App() {
  const [crime, setCrime] = useState(null);
  const [display, setDisplay] = useState("");
  const [displayLocation, setDisplayLocation] = useState(false);
  return (
    <>
      {/* <h1>Crime Data</h1>
      <CrimeSelector setCrime={setCrime} />
      {crime && <DisplayCrime {...crime} />} */}
      <div id="content">
        <main>
          <Map display={display} displayLocation={displayLocation} />
        </main>
        <aside>
          <DisplaySelector setDisplay={setDisplay} setDisplayLocation={setDisplayLocation} />
          <FilterSelector />
        </aside>
      </div>
      <footer>
        Developed by: April Katsaros and Nikita Sheptukhin
      </footer>
    </>
  );
}

export default App;
