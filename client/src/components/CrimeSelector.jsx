import { useState, useEffect } from "react";
import './CrimeSelector.css';

function CrimeSelector({ setCrime }) {
  const [crimes, setCrimes] = useState([]);

  useEffect(() => {
    fetch('/api/v1/crimes')
      .then(res => res.json())
      .then(json => setCrimes(json.crimes));
  }, []);

  function handleClick(e) {
    const li = e.target.closest('li');
    if (!li) return;

    const id = li.querySelector('.id').textContent;
    fetch(`/api/v1/crimes/${id}`)
      .then(res => res.json())
      .then(json => setCrime(json.crime));
  }

  return (
    <ul onClick={handleClick}>
      {crimes.map(crime => (
        <li key={crime._id}>
          <p className="id">{crime._id}</p>
          <p>In {crime.neighbourhood}, {crime.city}</p>
          <p>On {crime.latitude}°, {crime.longitude}°</p>
        </li>
      ))}
    </ul>
  );
}

export default CrimeSelector;
