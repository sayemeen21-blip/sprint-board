import { useDispatch } from 'react-redux';
import { COLUMNS, moveTask, removeTask } from '../features/tasksSlice';

export default function TaskCard({ task }) {
  const dispatch = useDispatch();
  return (
    <article className={`task-card task-card--${task.priority}`}>
      <div className="d-flex justify-content-between align-items-start gap-2">
        <h3 className="task-card__title h6 m-0">{task.title}</h3>
        <button
          type="button"
          className="btn-close btn-sm"
          aria-label={`Delete ${task.title}`}
          onClick={() => dispatch(removeTask(task.id))}
        />
      </div>
      <div className="d-flex justify-content-between align-items-center mt-2">
        <span className={`badge priority priority--${task.priority}`}>{task.priority}</span>
        <select
          className="form-select form-select-sm w-auto"
          aria-label={`Move ${task.title}`}
          value={task.status}
          onChange={(e) => dispatch(moveTask({ id: task.id, status: e.target.value }))}
        >
          {COLUMNS.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>
    </article>
  );
}
