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
    <div className="filterSelector">
      <fieldset>
        <legend>Filter</legend>
        <div>
          <FilterOptions
            type="checkbox"
            optionsType="Category"
            optionsList={categories}
            handleFilterChange={handleFilterChange}/>
          <FilterOptions
            type="checkbox"
            optionsType="City"
            optionsList={cities}
            handleFilterChange={handleFilterChange}/>
        </div>
        <div>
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
    if (attribute.toString().toUpperCase() === attribute) return attribute;
    return attribute.toString().toLowerCase().replaceAll(' ', '-');
  }

  const options = optionsList.map(option => {
    return <FilterOption
      key={option.index}
      type={type}
      name={formatAttribute(optionsType)}
      id={formatAttribute(option)}
      value={option}
      label={option}
      handleFilterChange={handleFilterChange}
    />;
  });

  return (
    <div className="filterOptions">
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
        : <div>
          {options}
        </div>
      }
    </div>
  );
}

function FilterOption({type, name, id, value, label, handleFilterChange}) {
  return (
    <div className="options">
      {type === 'option' ?
        <option
          id={id}
          value={value}
        >
          {label}
        </option>
        : <div>
          <input
            type={type}
            name={name}
            id={id}
            value={value}
            onChange={handleFilterChange}
          />
          <label htmlFor={id}>{label}</label>
        </div>
      }
    </div>
      
  );
}

export default FilterSelector;