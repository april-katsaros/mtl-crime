import { MapContainer, TileLayer } from 'react-leaflet';
import { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import './Map.css';
import CrimeMarkers from './CrimeMarkers';


function Map({display, displayLocation}) {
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
    {
      "_id":"690fb4bd84f6b29e74cc413f",
      "category":"Motor vehicle theft",
      "date":"2020-10-08",
      "postal_code":"H1Z 2S1",
      "city":"MONTREAL",
      "neighbourhood":"Saint-Michel",
      "year":"2020",
      "longitude":"-73.612",
      "latitude":"45.56"
    },
    {
      "_id":"690fb4bd84f6b29e74cc415b",
      "category":"Theft in / from a motor vehicle",
      "date":"2021-10-08",
      "postal_code":"H4J 1K7",
      "city":"MONTREAL",
      "neighbourhood":"Cartierville",
      "year":"2021",
      "longitude":"-73.701",
      "latitude":"45.532"
    }
  ];
  return (
    <>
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
        {display == 'markers' ?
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