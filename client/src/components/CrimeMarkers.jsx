import { Icon } from 'leaflet';
import { Marker, Popup } from 'react-leaflet';
import markerImage from '../assets/marker-icon.png'


const customIcon = new Icon({
  iconUrl: markerImage,
  iconSize: [20, 20],
  iconAnchor: [22, 30]
})

function CrimeMarkers({points}) {
  const markers = points.map(point => {
    return <Marker
      key={point.index}
      position={[point.latitude, point.longitude]}
      icon={customIcon}
      >
        <Popup>
            <div className="popup"></div>
        </Popup>
      </Marker>
  })
  return (
    <>{markers}</>
  )
}

export default CrimeMarkers;