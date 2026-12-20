import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../features/tasksSlice';

export default function TaskForm() {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [touched, setTouched] = useState(false);
  const invalid = touched && !title.trim();

  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!title.trim()) return;
    dispatch(addTask({ title, priority }));
    setTitle('');
    setTouched(false);
  };

  return (
    <form onSubmit={submit} noValidate className="row g-2" aria-label="Add task">
      <div className="col-12 col-sm">
        <label htmlFor="task-title" className="form-label small mb-1">
          New task
        </label>
        <input
          id="task-title"
          className={`form-control ${invalid ? 'is-invalid' : ''}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Review pull request"
        />
        <div className="invalid-feedback">Please enter a title.</div>
      </div>
      <div className="col-6 col-sm-3">
        <label htmlFor="task-priority" className="form-label small mb-1">
          Priority
        </label>
        <select id="task-priority" className="form-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div className="col-6 col-sm-auto d-flex align-items-end">
        <button type="submit" className="btn btn-primary w-100">
          Add task
        </button>
      </div>
    </form>
  );
}
