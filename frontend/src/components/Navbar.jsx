import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ auth }) {
  const navigate = useNavigate();
  const user = auth.user;

  const handleLogout = () => {
    auth.logout();
    navigate('/login');
  };

  return (
    <header className="bg-slate-900 text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 text-2xl font-bold tracking-tight">
          <span className="inline-block h-10 w-10 rounded-full bg-sky-500 text-center leading-10 text-lg font-bold">PN</span>
          <span>Thư viện DAU</span>
        </Link>
        <nav className="hidden md:flex flex-wrap items-center gap-4 text-sm font-medium text-slate-200">
          <Link to="/" className="hover:text-white">Sách</Link>
          {user && <Link to="/about" className="hover:text-white">Thông tin cá nhân</Link>}
          {user && <Link to="/history" className="hover:text-white">Lịch sử mượn</Link>}
          {user?.role === 'admin' && (
            <>
              <Link to="/admin" className="hover:text-white">Admin</Link>
              <Link to="/admin/books" className="hover:text-white">Quản lý sách</Link>
              <Link to="/admin/borrow" className="hover:text-white">Duyệt mượn/ trả</Link>
            </>
          )}
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          {user ? (
             <>
              <Link to="/about" className="text-sm font-bold text-sky-400 hover:text-sky-300 hover:underline">{user.name}</Link>
              <button onClick={handleLogout} className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-400">
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-400">Đăng nhập</Link>
              <Link to="/register" className="rounded-full border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">Đăng ký</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
