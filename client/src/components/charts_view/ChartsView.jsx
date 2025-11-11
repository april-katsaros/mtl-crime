import { useState, useEffect} from 'react';
import BarChart from './BarChart.jsx';
export default function ChartsView({operation, groupByField}) {
  const showPerBatch = 5;
  /*eslint-disable no-unused-vars*/
  const [limit, setLimit] = useState(showPerBatch + 1);
  const [offset, setOffset] = useState(0);
  const [max, setMax] = useState(0);

  useEffect(() => {
    const rawQueryParams = {
      operation: operation,
      groupByField: groupByField,
      limit: 1
    };
    const queryParams = new URLSearchParams(rawQueryParams);
    
    fetch(`/api/v1/crimes/stats?${queryParams.toString()}`)
      .then(res => res.json())
      .then(json => setMax(json.total))
      .catch(console.error);
  }, [operation, groupByField]);

  return (
    <>
      <h2>Charts</h2>
      <section>
        <h3>Crime {operation} by {groupByField}</h3>
        <div>
          <button
            onClick={() => {
              setOffset(Math.max(0, offset - showPerBatch));
            }}
            disabled={offset === 0}
          >
            Previous Batch
          </button>
          <button
            onClick={() => {
              setOffset(Math.min(max - limit, offset + showPerBatch));
            }}
            disabled={offset + limit >= max}
          >
            Next Batch
          </button>
        </div>
        <BarChart operation={operation} groupByField={groupByField} limit={limit} offset={offset} />
      </section>  
    </>
  );
}