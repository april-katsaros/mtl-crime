import { useState, useEffect } from "react";
import './CrimeSelector.css';
function CrimeSelector() {
    const [crimes, setCrimes] = useState([]);
    useEffect(() => {
        const res = fetch('/api/v1/crimes')
        .then(res => res.json())
        .then(json => setCrimes(json.crimes));
    }, []);
    return (
        <ul>
            {crimes.map(crime => <li key={crime._id}>
                <p>ID: {crime._id}</p>
                <p>In {crime.neighbourhood}, {crime.city}</p>
                <p>On {crime.latitude}°, {crime.longitude}°</p>
            </li>)}
        </ul>
    )
}
export default CrimeSelector