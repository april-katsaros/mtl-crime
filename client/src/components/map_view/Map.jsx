import { MapContainer, TileLayer } from 'react-leaflet';
import { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import CrimeMarkers from './CrimeMarkers';
import PaginationControls from '../utils/PaginationControls';

function Map({display, displayLocation, filters}) {
  const showPerBatch = 250;
  const [limit] = useState(showPerBatch);
  const [offset, setOffset] = useState(0);
  // TODO: unhardcode max
  // FIXME: Get total from db instead
  const max = 10000;
  const [points, setPoints] = useState([]);
  
  const attribution = '&copy; ' +
  '<a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
  const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  useEffect(() => {
    fetchPoints(setPoints, filters, limit, offset);
  }, [filters, limit, offset]);

  async function fetchPoints(setPoints, filters, limit = 250, offset = 0) {
    try {
      const rawQueryParams = { limit, offset };
      if (filters.length !== 0) {
        for (const val of filters) {
          if (!rawQueryParams[Object.keys(val)[0]]) {
            rawQueryParams[Object.keys(val)[0]] = [];
          }
          rawQueryParams[Object.keys(val)[0]].push(encodeURI(Object.values(val)[0]));
        }
      }
      const queryParams = new URLSearchParams(rawQueryParams);
      console.log(`/api/v1/crimes?${queryParams}`);
      const pointsResponse = await fetch(`/api/v1/crimes?${queryParams}`);
      if (!pointsResponse.ok) {
        throw new Error('Error: ', pointsResponse.status);
      }
      const pointsJson = await pointsResponse.json();
      setPoints(prev => {
        const newPoints = pointsJson.crimes || [];
        return JSON.stringify(prev) !== JSON.stringify(newPoints) ? newPoints : prev;
      });
      console.log(pointsJson.crimes);
    } catch (error) {
      console.error(error.message);
    }
  }

  // TODO: filter points using filters prop
  return (
    <>
      <PaginationControls 
        showPerBatch={showPerBatch} 
        offset={offset} 
        setOffset={setOffset} 
        limit={limit} 
        max={max}
      />
      <RenderMap
        attribution={attribution}
        tileUrl={tileUrl}
        points={points}
        display={display}
        displayLocation={displayLocation}
      />
    </>
  );
}

function RenderMap({attribution, tileUrl, points, display, displayLocation}) {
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
        {display === 'markers' ?
          <CrimeMarkers 
            points={points}
            displayLocation={displayLocation}
          />
          : null}
      </MapContainer>
      : null}
  </div>;
}

export default Map;