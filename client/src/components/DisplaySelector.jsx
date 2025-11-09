function DisplaySelector({setDisplay}) {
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
        <input onChange={e => handleDisplayChange(e)} type="radio" name="display" id="markers" value="markers" />
        <label htmlFor="markers">Markers</label>
      </div>
      <div>
        <input onChange={e => handleDisplayChange(e)} type="radio" name="display" id="heat-map" value="heat-map" />
        <label htmlFor="heat-map">Heat Map</label>
      </div>
      </fieldset>
    </div>
  )
}

export default DisplaySelector;