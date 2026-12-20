import { useDispatch, useSelector } from 'react-redux';
import { selectFilter, setPriorityFilter } from '../features/tasksSlice';

const OPTIONS = ['all', 'high', 'medium', 'low'];

export default function PriorityFilter() {
  const dispatch = useDispatch();
  const filter = useSelector(selectFilter);
  return (
    <div>
      <span className="form-label small d-block mb-1">Filter by priority</span>
      <div className="btn-group w-100" role="group" aria-label="Filter by priority">
        {OPTIONS.map((o) => (
          <button
            key={o}
            type="button"
            className={`btn btn-sm ${filter === o ? 'btn-primary' : 'btn-outline-primary'}`}
            aria-pressed={filter === o}
            onClick={() => dispatch(setPriorityFilter(o))}
          >
            {o[0].toUpperCase() + o.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}
