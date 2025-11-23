import { useEffect, useState } from 'react';
import Select from 'react-select';

function FilterSelector({handleFilterChange}) {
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
      <h5>Filter</h5>
      <div className="select">
        <Select
          options={neighbourhoods}
          isClearable={true}
          onChange={e => handleFilterChange(e)}
        />
      </div>
    </div>
  );
}
export default FilterSelector;