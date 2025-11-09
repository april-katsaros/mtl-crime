import { Icon } from 'leaflet';
import { Marker, Popup } from 'react-leaflet';
import markerImage from '../assets/marker-icon.png'


const customIcon = new Icon({
    iconUrl: markerImage,
    iconSize: [38, 38],
    iconAnchor: [22, 30]
})

function CrimeMarkers({}) {
    return (
        <></>
    )
}

export default CrimeMarkers;