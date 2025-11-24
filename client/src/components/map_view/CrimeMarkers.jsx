import { Icon } from 'leaflet';
import { Marker, Popup } from 'react-leaflet';
import markerImage from '../../assets/marker-icon.svg';

const customIcon = new Icon({
  iconUrl: markerImage,
  iconSize: [20, 20],
  iconAnchor: [15, 15]
});

function CrimeMarkers({points, displayLocation}) {
  const markers = points.map(point => {
    return <Marker
      key={point._id}
      position={[point.latitude, point.longitude]}
      icon={customIcon}
    >
      <Popup>
        <div className="popup">
          <p>Crime: {point.category}</p>
          <p>Date (yyyy-mm-dd): {point.date}</p>
          {displayLocation ?
            <div className="location-info">
              <p>City: {point.city}</p>
              <p>Neighbourhood: {point.neighbourhood}</p>
              <p>Postal code: {point.postal_code}</p>
              <p>Coordinates (lat, long): ({point.latitude}°, {point.longitude}°)</p>
            </div>
            : null}
        </div>
      </Popup>
    </Marker>;
  });
  
  return (
    <>{markers}</>
  );
}

export default CrimeMarkers;