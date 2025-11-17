/*eslint-disable @stylistic/max-len*/
import { useState, lazy, Suspense } from 'react';
import './App.css';
// import CrimeSelector from './components/CrimeSelector.jsx';
// import DisplayCrime from './components/DisplayCrime.jsx';
// import './App.css';
// import DisplaySelector from './components/map_view/DisplaySelector.jsx';
// import FilterSelector from './components/map_view/FilterSelector.jsx';
// import Map from './components/map_view/Map.jsx';
// import MapView from './components/map_view/MapView.jsx';
import MapView from './components/map_view/MapView.jsx';
import { toTitleCase } from '../../server/utils/validator.js';

function App() {
  /*eslint-disable no-unused-vars*/
  const [crime, setCrime] = useState(null);

  const LazyChartsView = lazy(() => import('./components/charts_view/ChartsView.jsx'));

  return (
    <>
      <Header
        title="Crime in Montreal"
        ids={['map-view', 'charts-view']} 
      />
      <main id="content">
        <MapView
          id="map-view"
        />
        <Suspense fallback={<div>Loading...</div>}>
          <LazyChartsView
            id="charts-view"
          />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

function Header({ title, ids}) {
  return (
    <header>
      <h1>{title}</h1>
      <Nav ids = {ids} />
    </header>
  );
}

function Nav({ ids }) {
  return (
    <nav>
      <ul>
        {ids.map(id =>
          <li key={id}>
            <a href={`#${id}`}>{toTitleCase(id.replace('-', ' '))}</a>
          </li>
        )}
      </ul>
    </nav>
  );
}

/*eslint-disable max-len*/
function Footer() {
  return (
    <footer>
      <p>Brought to you by:
        <ul>
          <li>April Katsaros</li>
          <li>Nikita Sheptukhin</li>
        </ul>
      </p>
      <p>
        Link to &nbsp;
        <a 
          href="https://www.kaggle.com/datasets/stevieknox/montreal-crime-data/data" 
          target="_blank">original dataset</a>
      </p>
      <p>
        Link to the repository &nbsp;
        <a
          href="https://gitlab.com/dawson-cst-cohort-2026/520/section2/teams/TeamN-22-AprilNikita/520-project-katsaros-sheptukhin" 
          target="_blank">here</a>
      </p>
    </footer>
  );
}
export default App;
