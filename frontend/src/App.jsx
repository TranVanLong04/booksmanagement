import { useMemo, useState } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import BookList from './pages/BookList';
import BookDetail from './pages/BookDetail';
import Profile from './pages/Profile';
import About from './pages/About';
import BorrowHistory from './pages/BorrowHistory';
import AdminDashboard from './pages/AdminDashboard';
import ManageBooks from './pages/ManageBooks';
import ManageUsers from './pages/ManageUsers';
import ManageBorrow from './pages/ManageBorrow';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('books-app-user');
    return saved ? JSON.parse(saved) : null;
  });

  const auth = useMemo(
    () => ({
      user,
      login(userData) {
        localStorage.setItem('books-app-user', JSON.stringify(userData));
        setUser(userData);
      },
      logout() {
        localStorage.removeItem('books-app-user');
        localStorage.removeItem('books-app-token');
        setUser(null);
      },
    }),
    [user]
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navbar auth={auth} />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<BookList auth={auth} />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login auth={auth} />} />
          <Route path="/register" element={<Register auth={auth} />} />
          <Route path="/books/:id" element={<BookDetail auth={auth} />} />
          <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/history" element={user ? <BorrowHistory auth={auth} /> : <Navigate to="/login" />} />
          <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} />
          <Route path="/admin/books" element={user?.role === 'admin' ? <ManageBooks /> : <Navigate to="/login" />} />
          <Route path="/admin/users" element={user?.role === 'admin' ? <ManageUsers /> : <Navigate to="/login" />} />
          <Route path="/admin/borrow" element={user?.role === 'admin' ? <ManageBorrow /> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
