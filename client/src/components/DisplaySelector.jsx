function DisplaySelector({}) {
    return (
        <div>
            <fieldset>
            <legend>Display</legend>
            <div>
                <input type="radio" name="display" id="markers" value="markers" checked />
                <label htmlFor="markers">Markers</label>
            </div>
            <div>
                <input type="radio" name="display" id="heat-map" value="heat-map" />
                <label htmlFor="heat-map">Heat Map</label>
            </div>
            </fieldset>
        </div>
    )
}

export default DisplaySelector;