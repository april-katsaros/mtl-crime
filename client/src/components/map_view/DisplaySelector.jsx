import './DisplaySelector.css';

function DisplaySelector({setDisplay, setDisplayLocation}) {
  function handleDisplayChange(e) {
    if (e.target.checked) {
      setDisplay(e.target.value);
    }
  }

  return (
    <div className="displaySelector">
      <fieldset>
        <legend>Display</legend>
        <div className="label-align">
          <input
            onChange={e => handleDisplayChange(e)}
            type="radio"
            name="display"
            id="markers"
            value="markers"
          />
          <label htmlFor="markers">Markers</label>
        </div>
        <div className="label-align">
          <input
            onChange={e => handleDisplayChange(e)}
            type="radio"
            name="display"
            id="heat-map"
            value="heat-map"
          />
          <label htmlFor="heat-map">Heat Map</label>
        </div>
        <br />
        <div className="label-align">
          <input
            onChange={e => setDisplayLocation(e.target.checked)}
            type="checkbox"
            name="location-toggle"
            id="location-toggle"
          />
          <label htmlFor="location-toggle">Location information</label>
        </div>
      </fieldset>
    </div>
  );
}

export default DisplaySelector;