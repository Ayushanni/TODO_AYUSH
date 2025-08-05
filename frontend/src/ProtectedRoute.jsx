import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import api from './api';

export default function ProtectedRoute({ children }) {
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    api.get('/auth/refresh')
      .then(() => setAuth(true))
      .catch(() => setAuth(false));
  }, []);

  if (auth === null) return <div>Loading...</div>;
  if (!auth) return <Navigate to="/login" />;
  return children;
}
