import { useEffect, useState } from 'react';
import { getBooks, borrowBook } from '../services/api';
import BookCard from '../components/BookCard';

export default function BookList({ auth }) {
  const [search, setSearch] = useState('');
  const [books, setBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadBooks = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getBooks(search);
      setBooks(response.data);
      if (!response.data.length) {
        setError('Chưa tìm thấy sách. Nếu bạn vừa cài đặt dự án, vui lòng import database.sql và chạy backend.');
      }
    } catch (err) {
      console.error(err);
      setError('Không thể tải danh sách sách từ backend. Vui lòng kiểm tra backend đang chạy tại http://localhost:5000 và database đã được khởi tạo.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
    loadBooks();
  }, [search]);

  const handleBorrow = async (book_id) => {
    if (!auth.user) return alert('Vui lòng đăng nhập để mượn sách.');
    try {
      await borrowBook(book_id);
      alert('Yêu cầu mượn sách đã được gửi.');
      loadBooks();
    } catch (error) {
      alert(error.response?.data?.message || 'Mượn sách thất bại');
    }
  };

  const categories = Array.from(new Set(books.map((book) => book.category).filter(Boolean)));

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.18),_transparent_35%),linear-gradient(180deg,_#0f172a_0%,_#1e293b_100%)] p-8 text-white shadow-2xl sm:p-12">
        <div className="max-w-6xl mx-auto flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-sky-300">Thư viện DAU</p>
            <h1 className="text-5xl font-semibold leading-tight text-white sm:text-6xl">Sách hay mỗi ngày cho người đam mê tri thức</h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-200">Khám phá kho sách đa dạng, mượn nhanh, theo dõi lịch sử và gửi yêu cầu trả sách dễ dàng.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">Sách mới</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">Bán chạy</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">Tâm lý</span>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white">Văn học</span>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-[2rem] bg-slate-800/80 p-6 shadow-lg">
              <p className="text-sm uppercase tracking-[0.25em] text-sky-300">Ưu đãi</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Mượn sách nhanh, nhận thông báo khi duyệt</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">Quản lý mượn trả rõ ràng, cho phép admin duyệt và trả sách chuyên nghiệp.</p>
            </div>
            <div className="overflow-hidden rounded-[2rem] bg-slate-800/80 p-6 shadow-lg">
              <p className="text-sm uppercase tracking-[0.25em] text-sky-300">Gợi ý</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Thư viện của bạn, luôn sẵn sàng</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">Tìm kiếm dễ dàng và duyệt sách theo danh mục yêu thích của bạn.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Danh mục nổi bật</h2>
            <p className="mt-1 text-sm text-slate-500">Chọn thể loại phù hợp với phong cách đọc của bạn.</p>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo tên, tác giả, thể loại"
            className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 shadow-sm outline-none transition focus:border-sky-500 lg:max-w-xl"
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="rounded-full border border-slate-300 bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:border-slate-400 hover:bg-slate-200">Tất cả sách</button>
          {categories.map((category) => (
            <button key={category} className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-700 transition hover:border-slate-400 hover:bg-slate-100">
              {category}
            </button>
          ))}
        </div>
      </section>

      {error && (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-5 text-rose-700 shadow-sm">
          <strong className="block text-lg font-semibold">Không thể tải sách</strong>
          <p className="mt-2 text-sm leading-6">{error}</p>
          <p className="mt-3 text-sm text-slate-500">Kiểm tra backend và dữ liệu mẫu trong database.</p>
        </div>
      )}

      {loading ? (
        <div className="rounded-3xl bg-white p-8 text-center shadow">Đang tải sách...</div>
      ) : books.length > 0 ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
            {books.slice((currentPage - 1) * 10, currentPage * 10).map((book) => (
              <BookCard key={book.id} book={book} onBorrow={handleBorrow} auth={auth} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {Array.from({ length: Math.ceil(books.length / 10) }, (_, index) => index + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${page === currentPage ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
              >
                {page}
              </button>
            ))}
          </div>
        </>
      ) : (
        !error && (
          <div className="rounded-3xl bg-white p-8 text-center shadow">
            <p className="text-slate-700">Hiện chưa có sách trong thư viện.</p>
            <p className="mt-2 text-sm text-slate-500">Nếu backend đang chạy, hãy kiểm tra lại dữ liệu mẫu trong database.sql.</p>
          </div>
        )
      )}
    </div>
  );
}
