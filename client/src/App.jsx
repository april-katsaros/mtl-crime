import { useState } from 'react';
import CrimeSelector from './components/CrimeSelector.jsx';
import DisplayCrime from './components/DisplayCrime.jsx';
import './App.css';

function App() {
  const [crime, setCrime] = useState(null);
  return (
    <>
      <h1>Crime Data</h1>
      <CrimeSelector setCrime={setCrime} />
      {crime && <DisplayCrime {...crime} />}
    </>
  );
}

export default App;
