import { COLUMNS } from '../features/tasksSlice';
import Column from './Column';

export default function Board() {
  return (
    <div className="row g-3">
      {COLUMNS.map((c) => (
        <div className="col-12 col-md-4" key={c.id}>
          <Column status={c.id} label={c.label} />
        </div>
      ))}
    </div>
  );
}
