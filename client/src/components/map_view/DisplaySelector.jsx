import './DisplaySelector.css';

function DisplaySelector({setDisplay, setDisplayLocation}) {
  function handleDisplayChange(e) {
    if (e.target.checked) {
      setDisplay(e.target.value);
    }
  }

  return (
    <div>
      <fieldset>
        <legend>Display</legend>
        <div>
<<<<<<< HEAD
          <input
            onChange={e => handleDisplayChange(e)}
            type="radio"
            name="display"
            id="markers"
            value="markers"
          />
          <label htmlFor="markers">Markers</label>
        </div>
        <div>
          <input
            onChange={e => handleDisplayChange(e)}
            type="radio"
            name="display"
            id="heat-map"
            value="heat-map"
          />
=======
          <input 
            onChange={e => handleDisplayChange(e)} 
            type="radio" 
            name="display" 
            id="markers" 
            value="markers" />
          <label htmlFor="markers">Markers</label>
        </div>
        <div>
          <input 
            onChange={e => handleDisplayChange(e)} 
            type="radio" 
            name="display" 
            id="heat-map" 
            value="heat-map" />
>>>>>>> 576a0e5 (format code to please eslint)
          <label htmlFor="heat-map">Heat Map</label>
        </div>
        <br />
        <div>
<<<<<<< HEAD
          <input
            onChange={e => setDisplayLocation(e.target.checked)}
            type="checkbox"
            name="location-toggle"
            id="location-toggle"
          />
=======
          <input 
            onChange={e => setDisplayLocation(e.target.checked)} 
            type="checkbox" 
            name="location-toggle" 
            id="location-toggle" />
>>>>>>> 576a0e5 (format code to please eslint)
          <label htmlFor="location-toggle">Location information</label>
        </div>
      </fieldset>
    </div>
  );
}

export default DisplaySelector;