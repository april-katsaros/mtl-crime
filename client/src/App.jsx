/*eslint-disable @stylistic/max-len*/
import { useState, lazy, Suspense } from 'react';
import './App.css';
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
        ids={['overview', 'map-view', 'charts-view']} 
      />
      <main id="content">
        <section id="overview">
          <h2>Overview</h2>
          <div className="overview-content">

            <div>
              <p>
                The Montreal Crime Visualizer is an interactive web application designed to help residents, students, newcomers, and researchers understand which areas of Montreal are safer based on crime data from 2020 to 2021.
              </p>
              <p>The data provided contains:</p>
              <ul>
                <li>Crime types</li>
                <li>Postal codes</li>
                <li>Cities</li>
                <li>Neighbourhoods</li>
                <li>Coordinates</li>
                <li>Dates</li>
              </ul>
            </div>
            <div>
              <p>Different neighbourhoods experience different levels and types of crime.</p>
              <p>The purpose of this project is to help users answer practical, safety-related questions such as:</p>
              <ul>
                <li>Which neighbourhoods have the lowest crime rates?</li>
                <li>Which areas see higher incidents of property or violent crime?</li>
                <li>Are certain neighbourhoods consistently safer across both years?</li>
                <li>How do crime patterns differ between central, residential, and suburban areas?</li>
              </ul>
            </div>
            <div>
              <p>This empowers users to make informed decisions about:</p>
              <ul>
                <li>Where they might want to live</li>
                <li>Which areas they feel comfortable visiting</li>
                <li>How crime is distributed across the city</li>
              </ul>
            </div>
          </div>
        </section>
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

function Footer() {
  return (
    <footer>
      <div>
        <p>Brought to you by:
        </p>
        <ul>
          <li>April Katsaros</li>
          <li>Nikita Sheptukhin</li>
        </ul>
      </div>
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
