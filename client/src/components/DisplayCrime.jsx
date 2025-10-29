function DisplayCrime({
  _id,
  category,
  date,
  /* eslint-disable-next-line camelcase */
  postal_code,
  city,
  neighbourhood,
  year,
  latitude,
  longitude
}) {
  const dateObj = new Date(date);
  const dateString = dateObj.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' });
  return (
    <div className="displayCrime">
      <h2>{_id}</h2>
      <p>Crime committed in year {year} on {dateString}</p>
      <p>Type: {category}</p>
      <p>Crime committed in: {neighbourhood}, {city}</p>
      {/* eslint-disable-next-line camelcase */}
      <p>In {postal_code} area</p>
      <p>Coordinates: {latitude}°, {longitude}°</p>
    </div>
  );
}

export default DisplayCrime;