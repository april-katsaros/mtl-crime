import { useEffect, useState} from 'react';
import './FilterSelector.css';

function FilterSelector() {
  const [categories, setCategories] = useState([]);
  const [years, setYears] = useState([]);
  const [cities, setCities] = useState([]);
  const [neighbourhoods, setNeighbourhoods] = useState([]);
  
  let endpoint = '/api/v1/crimes/stats?operation=count&groupByField='

  useEffect(() => {
    setOptions();
  }, []);

  async function setOptions() {
    setCategories(await fetchOptions(endpoint + 'category'));
    setYears(await fetchOptions(endpoint + 'year'));
    setCities(await fetchOptions(endpoint + 'city'));
    setNeighbourhoods(await fetchOptions(endpoint + 'neighbourhood'));
  }

  async function fetchOptions(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Error: ', response.status);
      }
      const json = await response.json();
      return getFormattedOptions(json);
    } catch (error) {
      console.error(error.message);
    }
  }

  async function getFormattedOptions(json) {
    let optionsList = [];
    for (const option of json.stats) {
      optionsList.push(option._id);
    }
    return optionsList;
  }

  function handleFilterChange() {
    
  }

  return (
    <div>
      <fieldset>
        <legend>Filter</legend>
        <form onSubmit={e => e.preventDefault}>
          <FilterOptions optionsType="Crime" optionsList={categories}/>
          <FilterOptions optionsType="Year" optionsList={years}/>
          <FilterOptions optionsType="City" optionsList={cities}/>
          <FilterOptions optionsType="Neighbourhood" optionsList={neighbourhoods}/>
          <button type="submit">Apply</button>
        </form>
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