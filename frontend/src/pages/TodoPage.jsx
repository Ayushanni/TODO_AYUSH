import React, { useEffect, useState } from 'react';
import api from '../api';
import StarRating from '../components/StarRating';
import { useNavigate } from 'react-router-dom';

const TodoPage = () => {
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editRating, setEditRating] = useState(0);

  const fetchTodos = async () => {
    try {
      const res = await api.get('/todos');
      console.log(res.data);
      setTodos(res.data || []);
    } catch (err) {
      console.error('Failed to fetch todos:', err);
      if (err.response?.status === 401) {
        navigate('/login');
      } else {
        setError('Failed to load todos.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async () => {
    if (!title.trim()) {
      alert('Title is required');
      return;
    }
    try {
      const res = await api.post('/todos', { title, description, rating });
      if (res.data) {
        setTodos([...todos, res.data]);
      } else {
        console.error('No todo returned in response:', res.data);
      }
      setTitle('');
      setDescription('');
      setRating(0);
    } catch (err) {
      console.error('Failed to add todo:', err);
      alert('Something went wrong while adding the todo.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (err) {
      console.error('Failed to delete todo:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
      alert('Successfully logged out');
      navigate('/login');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  const startEditing = (todo) => {
    setEditingId(todo._id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setEditRating(todo.rating);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
    setEditRating(0);
  };

  const handleUpdate = async (id) => {
    try {
      const res = await api.put(`/todos/${id}`, {
        title: editTitle,
        description: editDescription,
        rating: editRating,
      });
      setTodos(todos.map((t) => (t._id === id ? res.data : t)));
      cancelEditing();
    } catch (err) {
      console.error('Failed to update todo:', err);
      alert('Failed to update todo.');
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800">Your Todo List</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md shadow-md"
        >
          Logout
        </button>
      </div>

      {/* Form */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Add a New Todo</h2>
        <input
          type="text"
          placeholder="Title (required)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded mb-3"
        />
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded mb-3"
        />
        <div className="mb-4">
          <StarRating rating={rating} onRate={(value) => setRating(value)} />
        </div>
        <button
          onClick={handleAddTodo}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md"
        >
          Add Todo
        </button>
      </div>

      {/* Error */}
      {error && <div className="text-red-500 text-center mb-4">{error}</div>}

      {/* Todo List */}
      {loading ? (
        <p className="text-center text-gray-600">Loading todos...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {todos.length === 0 ? (
            <p className="text-gray-600">No todos yet.</p>
          ) : (
            todos.map((todo) => (
              <div
                key={todo._id}
                className="bg-white p-4 rounded shadow-md border"
              >
                {editingId === todo._id ? (
                  <>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded mb-2"
                    />
                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded mb-2"
                    />
                    <StarRating
                      rating={editRating}
                      onRate={(value) => setEditRating(value)}
                    />
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => handleUpdate(todo._id)}
                        className="px-3 py-1 bg-green-500 text-white rounded"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEditing}
                        className="px-3 py-1 bg-gray-400 text-white rounded"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-xl font-semibold mb-1">
                      {todo.title}
                    </h3>
                    {todo.description && (
                      <p className="text-gray-700 mb-2">{todo.description}</p>
                    )}
                    <StarRating rating={todo.rating} onRate={() => {}} />
                    <div className="mt-4 flex gap-3">
                      <button
                        onClick={() => startEditing(todo)}
                        className="text-sm text-blue-500 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(todo._id)}
                        className="text-sm text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default TodoPage;



