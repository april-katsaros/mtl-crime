import './FilterSelector.css';

function FilterSelector() {
  // function handleFilterChange() {
    
  // }
  return (
    <div>
      <fieldset>
        <legend>Filter</legend>
        {/* TODO: unhardcode values, create list from unique values in db */}
        <FilterOptions optionsType="Crime" optionsList={
          [
            'Motor vehicle theft',
            'Theft in / from a motor vehicle'
          ]
        }/>
        <FilterOptions optionsType="Year" optionsList={[2020, 2021]}/>
        <FilterOptions optionsType="City" optionsList={
          [
            'MONTREAL',
            'SAINT-LAURENT'
          ]
        }/>
      </fieldset>
    </div>
  );
}

function FilterOptions({optionsType, optionsList}) {
  function formatAttribute(attribute) {
    return toString(attribute).toLowerCase().replace(' ', '-');
  }

  const options = optionsList.map(option => {
    return <FilterOption
      key={option.index}
      name={formatAttribute(optionsType)}
      id={formatAttribute(option)}
      value={option}
      label={option}
    />;
  });

  return (
    <div style={{display: 'flex', flexDirection: 'column'}}>
      <h4>{optionsType}</h4>
      {options}
    </div>
  );
}

function FilterOption({name, id, value, label}) {
  return (
    <div style={{display: 'flex', flexDirection: 'row'}}>
      <input 
        type="checkbox"
        name={name}
        id={id}
        value={value}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export default FilterSelector;