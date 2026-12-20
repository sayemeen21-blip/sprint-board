import { useSelector } from 'react-redux';
import { selectProgress } from '../features/tasksSlice';

export default function Stats() {
  const { done, total, percent } = useSelector(selectProgress);
  return (
    <div className="stats" aria-label="Sprint progress">
      <span className="small me-2">
        {done}/{total} done
      </span>
      <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100">
        <div className="progress-bar" style={{ width: `${percent}%` }}>
          {percent}%
        </div>
      </div>
    </div>
  );
}
