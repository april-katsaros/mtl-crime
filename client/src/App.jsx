import { useState } from 'react';
import CrimeSelector from './components/CrimeSelector.jsx';
import DisplayCrime from './components/DisplayCrime.jsx';
import './App.css';
import DisplaySelector from './components/DisplaySelector.jsx';
import Map from './components/Map.jsx'

function App() {
  const [crime, setCrime] = useState(null);
  const [display, setDisplay] = useState("");
  return (
    <>
      {/* <h1>Crime Data</h1>
      <CrimeSelector setCrime={setCrime} />
      {crime && <DisplayCrime {...crime} />} */}
      <div id="content">
        <main>
          <Map display={display} />
        </main>
        <aside>
          <DisplaySelector setDisplay={setDisplay} />
        </aside>
      </div>
      <footer>
        Developed by: April Katsaros and Nikita Sheptukhin
      </footer>
    </>
  );
}

export default App;
