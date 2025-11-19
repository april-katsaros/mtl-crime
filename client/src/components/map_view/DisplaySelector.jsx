function DisplaySelector({setDisplayLocation}) {

  return (
    <div className="displaySelector">
      <fieldset>
        <legend>Display</legend>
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