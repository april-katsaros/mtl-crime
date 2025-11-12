import { useEffect, useState} from 'react';
import './FilterSelector.css';

function FilterSelector({handleFilterChange}) {
  const [categories, setCategories] = useState([]);
  const [years, setYears] = useState([]);
  const [cities, setCities] = useState([]);
  const [neighbourhoods, setNeighbourhoods] = useState([]);
  const endpoint = '/api/v1/crimes/stats?operation=count&groupByField=';

  useEffect(() => {
    setOptions();
    /* eslint-disable-next-line react-hooks/exhaustive-deps */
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
    const optionsList = [];
    for (const option of json.stats) {
      optionsList.push(option._id);
    }
    return optionsList;
  }

  return (
    <div>
      <fieldset>
        <legend>Filter</legend>
        <FilterOptions
          optionsType="Crime"
          optionsList={categories}
          handleFilterChange={handleFilterChange}/>
        <FilterOptions
          optionsType="Year"
          optionsList={years}
          handleFilterChange={handleFilterChange}/>
        <FilterOptions
          optionsType="City"
          optionsList={cities}
          handleFilterChange={handleFilterChange}/>
        <FilterOptions
          optionsType="Neighbourhood"
          optionsList={neighbourhoods}
          handleFilterChange={handleFilterChange}/>
      </fieldset>
    </div>
  );
}

function FilterOptions({optionsType, optionsList, handleFilterChange}) {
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
      handleFilterChange={handleFilterChange}
    />;
  });

  return (
    <div style={{display: 'flex', flexDirection: 'column'}}>
      <h4>{optionsType}</h4>
      {options}
    </div>
  );
}

function FilterOption({name, id, value, label, handleFilterChange}) {
  return (
    <div style={{display: 'flex', flexDirection: 'row'}}>
      <input
        type="checkbox"
        name={name}
        id={id}
        value={value}
        onChange={handleFilterChange}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

export default FilterSelector;