import { MapContainer, TileLayer } from 'react-leaflet';
import { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import './Map.css';
import CrimeMarkers from './CrimeMarkers';


function Map({display}) {
  // const [points, setPoints] = useState([]);
  const attribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
  const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  // useEffect(() => {
  //   fetchPoints('/api/v1/crimes/');
  // }, []);

  // async function fetchPoints(url) {
  //   try {
  //     const pointsResponse = await fetch(url);
  //     console.log(pointsResponse);
  //     if (!pointsResponse.ok) {
  //       throw new Error('Error: ', pointsResponse.status);
  //     }
  //     const pointsJson = await pointsResponse.json();
  //     console.log(pointsJson);
  //     setPoints(pointsJson.crimes);
  //     console.log(pointsJson.crimes);
  //   } catch (error) {
  //     console.error(error.message);
  //   }
  // }

  const points = [
    {'latitude':45.5, 'longitude':-73.5},
    {'latitude':45.4, 'longitude':-73.4}
  ];
  return (
    <>
      <RenderMap
        attribution={attribution}
        tileUrl={tileUrl}
        points={points}
        display={display}
      />
    </>
  );
}

function RenderMap({attribution, tileUrl, points, display}) {
  return <div className="map-container">
    {points.length > 0 ?
      <MapContainer
        center={[45.5, -73.5]}
        zoom={12}
        zoomControl={true}
        updateWhenZooming={false}
        updateWhenIdle={true}
        preferCanvas={true}
        minZoom={10}
        maxZoom={16}
        // TODO: fix map bounds
        maxBounds={[[45.2, -74.2], [45.9, -73.0]]}
        maxBoundsViscosity={1}
      >
        <TileLayer
          attribution={attribution}
          url={tileUrl}
        />
        {display == 'markers' ?
          <CrimeMarkers 
          points={points}
          />
        : null}
      </MapContainer>
      : null}
  </div>;
}

export default Map;