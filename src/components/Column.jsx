import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { selectByStatus } from '../features/tasksSlice';
import TaskCard from './TaskCard';

export default function Column({ status, label }) {
  const selector = useMemo(() => selectByStatus(status), [status]);
  const tasks = useSelector(selector);
  return (
    <section className={`board-column board-column--${status}`} aria-label={label}>
      <h2 className="board-column__title h6">
        {label} <span className="badge text-bg-secondary ms-1">{tasks.length}</span>
      </h2>
      {tasks.length === 0 && <p className="text-muted small m-0">No tasks here.</p>}
      <ul className="list-unstyled m-0 d-grid gap-2">
        {tasks.map((t) => (
          <li key={t.id}>
            <TaskCard task={t} />
          </li>
        ))}
      </ul>
    </section>
  );
}
