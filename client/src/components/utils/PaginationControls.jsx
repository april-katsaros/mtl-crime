export default function PaginationControls({
  showPerBatch,
  offset,
  setOffset,
  limit,
  max
}) {
  const offsetAt0 = offset === 0;
  const offsetAtMax = offset + limit >= max;

  if (offsetAt0 && offsetAtMax) {
    return <p>Showing all results</p>;
  } else {
    return (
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
    );
  }
}