import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearError, fetchTasks } from './features/tasksSlice';
import Board from './components/Board';
import Stats from './components/Stats';
import TaskForm from './components/TaskForm';
import PriorityFilter from './components/PriorityFilter';

export default function App() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <>
      <header className="app-header">
        <div className="container py-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
          <h1 className="h4 m-0">Sprint Board</h1>
          <Stats />
        </div>
      </header>

      <main className="container py-4">
        {error && (
          <div className="alert alert-danger d-flex justify-content-between align-items-center" role="alert">
            <span>{error}</span>
            <button type="button" className="btn-close" aria-label="Dismiss error" onClick={() => dispatch(clearError())} />
          </div>
        )}

        <div className="row g-3 align-items-end mb-4">
          <div className="col-12 col-lg-8">
            <TaskForm />
          </div>
          <div className="col-12 col-lg-4">
            <PriorityFilter />
          </div>
        </div>

        {loading === 'loading' ? (
          <div className="text-center py-5" role="status">
            <div className="spinner-border text-primary" />
            <span className="visually-hidden">Loading tasks…</span>
          </div>
        ) : (
          <Board />
        )}
      </main>
    </>
  );
}
