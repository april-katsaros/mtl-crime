import { useEffect, useState} from 'react';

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
        <div style={{float: 'left'}}>
          <FilterOptions
            type="checkbox"
            optionsType="Crime"
            optionsList={categories}
            handleFilterChange={handleFilterChange}/>
          <FilterOptions
            type="checkbox"
            optionsType="City"
            optionsList={cities}
            handleFilterChange={handleFilterChange}/>
        </div>
        <div style={{float: 'right'}}>
          <FilterOptions
            type="checkbox"
            optionsType="Year"
            optionsList={years}
            handleFilterChange={handleFilterChange}/>
          <FilterOptions
            type="checkbox"
            optionsType="Neighbourhood"
            optionsList={neighbourhoods}
            handleFilterChange={handleFilterChange}/>
        </div>
      </fieldset>
    </div>
  );
}

function FilterOptions({type, optionsType, optionsList, handleFilterChange}) {
  function formatAttribute(attribute) {
    return attribute.toString().toLowerCase().replace(' ', '-');
  }

  const options = optionsList.map(option => {
    return <FilterOption
      key={option.index}
      type={type}
      id={formatAttribute(option)}
      value={option}
      label={option}
      handleFilterChange={handleFilterChange}
    />;
  });

  return (
    <div style={{display: 'flex', flexDirection: 'column'}}>
      <h4>{optionsType}</h4>
      {type === 'option' ?
        <>
          <input
            list={formatAttribute(optionsType)}
            placeholder={`Select a ${formatAttribute(optionsType)}`}
          />
          <datalist id={formatAttribute(optionsType)}>
            {options}
          </datalist>
        </>
        : <div style={{overflow: 'scroll', height: '75px', padding: '0.5rem', margin: '0.5rem'}}>
          {options}
        </div>
      }
    </div>
  );
}

function FilterOption({type, id, value, label, handleFilterChange}) {
  return (
    <>
      {type === 'option' ?
        <option
          id={id}
          value={value}
        >
          {label}
        </option>
        : <div style={{display: 'flex', flexDirection: 'row'}}>
          <input
            type={type}
            id={id}
            value={value}
            onChange={handleFilterChange}
          />
          <label htmlFor={id}>{label}</label>
        </div>
      }
    </>
      
  );
}

export default FilterSelector;