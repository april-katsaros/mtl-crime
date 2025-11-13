import { useState, lazy, Suspense } from 'react';
import './App.css';
// import CrimeSelector from './components/CrimeSelector.jsx';
// import DisplayCrime from './components/DisplayCrime.jsx';
// import './App.css';
// import DisplaySelector from './components/map_view/DisplaySelector.jsx';
// import FilterSelector from './components/map_view/FilterSelector.jsx';
// import Map from './components/map_view/Map.jsx';
// import MapView from './components/map_view/MapView.jsx';
import ChartsView from './components/charts_view/ChartsView.jsx';
import MapView from './components/map_view/MapView.jsx';

function App() {
  /*eslint-disable no-unused-vars*/
  const [crime, setCrime] = useState(null);

  const LazyChartsView = lazy(() => import('./components/charts_view/ChartsView.jsx'));

  return (
    <>
      <header>
        <h1>Crime Data</h1>
      </header>
      <div id="content">
        <MapView />
        <Suspense fallback={<div>Loading...</div>}>
          <LazyChartsView/>
        </Suspense>
      </div>
      {/* <footer>
        Developed by: April Katsaros and Nikita Sheptukhin
      </footer> */}
    </>
  );
}

export default App;
