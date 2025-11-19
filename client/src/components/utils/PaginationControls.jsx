import './PaginationControls.css';

export default function PaginationControls({
  showPerBatch,
  offset,
  setOffset,
  limit,
  max,
  displayComparison = false,
  comparisonMode = false,
  setComparisonMode = () => {},
  id = ''
}) {
  const offsetAt0 = offset === 0;
  const offsetAtMax = offset + limit >= max;

  if (offsetAt0 && offsetAtMax) {
    return (
      <div className="pagination">
        <p>Showing all results</p>
        {displayComparison &&
          <ComparisonControls
            id={id}
            setComparisonMode={setComparisonMode}
            comparisonMode={comparisonMode}
          />
        }
      </div>);
  } else {
    return (
      <div className="pagination">
        <div>
          <button
            onClick={() => setOffset(Math.max(0, offset - showPerBatch))}
            disabled={offsetAt0}
          >
            Previous Batch
          </button>
          <button
            onClick={() => setOffset(Math.min(max - limit, offset + showPerBatch))}
            disabled={offsetAtMax}
          >
            Next Batch
          </button>
        </div>
        {displayComparison && 
        <ComparisonControls
          id={id}
          setComparisonMode={setComparisonMode}
          comparisonMode={comparisonMode}
        />}
      </div>
    );
  }
}

function ComparisonControls({id, setComparisonMode, comparisonMode}) {
  return (
    <div>
      <label htmlFor={`${id}ComparisonMode`}>
        <span>Comparison Mode</span>
        <input 
          type="checkbox" 
          name={`${id}ComparisonMode`} 
          id={`${id}ComparisonMode`} 
          checked={comparisonMode}
          onChange={() => setComparisonMode(!comparisonMode)}/>
      </label>
    </div>
  );
}