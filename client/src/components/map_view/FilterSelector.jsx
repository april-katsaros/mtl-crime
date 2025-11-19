import { useEffect, useState, React} from 'react';
import Select from 'react-select';

function FilterSelector({setFilter}) {
  const [neighbourhoods, setNeighbourhoods] = useState([]);
  const endpoint = '/api/v1/crimes/stats?operation=count&groupByField=';

  useEffect(() => {
    setOptions();
    /* eslint-disable-next-line react-hooks/exhaustive-deps */
  }, []);

  async function setOptions() {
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
      // https://codesandbox.io/p/sandbox/y6g32k?file=%2Fdocs%2Fdata.ts
      optionsList.push({value: option._id, label: option._id});
    }
    return optionsList;
  }

  return (
    <div>
      <Select
        options={neighbourhoods}
        onChange={e => setFilter({'neighbourhood': e.value})}
      />
    </div>
  );
}

// function FilterOptions({type, optionsType, optionsList, handleFilterChange}) {
//   function formatAttribute(attribute) {
//     if (attribute.toString().toUpperCase() === attribute) return attribute;
//     return attribute.toString().toLowerCase().replaceAll(' ', '-');
//   }

//   const options = optionsList.map(option => {
//     return <FilterOption
//       key={option.index}
//       type={type}
//       name={formatAttribute(optionsType)}
//       id={formatAttribute(option)}
//       value={option}
//       label={option}
//       handleFilterChange={handleFilterChange}
//     />;
//   });

//   return (
//     <div style={{overflow: 'scroll', height: '75px', padding: '0.5rem', margin: '0.5rem'}}>
//       {options}
//     </div>
//   );
// }

// function FilterOption({type, name, id, value, label, handleFilterChange}) {
//   return (
//     <div style={{display: 'flex', flexDirection: 'row'}}>
//       <input
//         type={type}
//         name={name}
//         id={id}
//         value={value}
//         onChange={handleFilterChange}
//       />
//       <label htmlFor={id}>{label}</label>
//     </div>
//   );
// }

export default FilterSelector;