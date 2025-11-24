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
    <div className="filterSelector">
      <label htmlFor="neighbourhood-select">Filter</label>
      <div className="select">
        <Select
          id="neighbourhood-select"
          placeholder="View a neighbourhood"
          options={neighbourhoods}
          isClearable={true}
          onChange={e => handleFilterChange(e)}
          styles={{
            control: (base) => ({
              ...base,
              backgroundColor: 'var(--light-pink)',
              borderColor: 'var(--dark-brown)',
              color: 'var(--dark-brown)',
              fontFamily: '"Gowun Dodum", sans-serif',
              fontSize: 'var(--select-font-size)',
              boxShadow: 'none',
              transition: 'all 175ms ease-in-out',
              ':hover': {
                borderColor: 'var(--dark-brown)'
              }
            }),

            singleValue: (base) => ({
              ...base,
              color: 'var(--dark-brown)',
              fontFamily: '"Gowun Dodum", sans-serif',
              fontSize: 'var(--select-font-size)'
            }),

            placeholder: (base) => ({
              ...base,
              color: 'var(--dark-brown)',
              fontFamily: '"Gowun Dodum", sans-serif',
              fontSize: 'var(--select-font-size)'
            }),

            input: (base) => ({
              ...base,
              color: 'var(--dark-brown)',
              fontFamily: '"Gowun Dodum", sans-serif',
              fontSize: 'var(--select-font-size)'
            }),

            option: (base, state) => ({
              ...base,
              backgroundColor:
      state.isSelected
        ? 'var(--pastel-blue)'
        : state.isFocused
          ? 'var(--salmon)'
          : 'var(--light-pink)',
              color: 'var(--dark-brown)',
              fontFamily: '"Gowun Dodum", sans-serif',
              fontSize: 'var(--select-font-size)',
              cursor: 'pointer',
              transition: 'all 175ms ease-in-out'
            }),

            dropdownIndicator: (base) => ({
              ...base,
              color: 'var(--dark-brown)'
            }),

            indicatorSeparator: (base) => ({
              ...base,
              backgroundColor: 'var(--dark-brown)'
            }),

            menu: (base) => ({
              ...base,
              backgroundColor: 'var(--light-pink)',
              border: '1px solid var(--dark-brown)',
              fontFamily: '"Gowun Dodum", sans-serif',
              fontSize: 'var(--select-font-size)',
            })
          }}
        />
      </div>
    </div>
  );
}
export default FilterSelector;