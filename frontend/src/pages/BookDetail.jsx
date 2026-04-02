import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getBook, borrowBook } from '../services/api';
import { getImageUrl } from '../utils/imageHelper';

export default function BookDetail({ auth }) {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadBook = async () => {
    setLoading(true);
    try {
      const response = await getBook(id);
      setBook(response.data);
    } catch (error) {
      alert('Không thể tải thông tin sách.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBook();
  }, [id]);

  const handleBorrow = async () => {
    if (!auth.user) return alert('Vui lòng đăng nhập để mượn sách.');
    if (auth.user.role === 'admin') return;
    try {
      await borrowBook(book.id);
      alert('Yêu cầu mượn sách đã được gửi.');
      loadBook();
    } catch (error) {
      alert(error.response?.data?.message || 'Mượn sách thất bại');
    }
  };

  if (loading) return <div className="rounded-3xl bg-white p-8 shadow">Đang tải thông tin sách...</div>;
  if (!book) return <div className="rounded-3xl bg-white p-8 shadow">Không tìm thấy sách.</div>;

  const imageUrl = getImageUrl(book.image);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-5 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-white p-5 shadow-xl sm:p-6 max-h-[560px] overflow-hidden">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">{book.title}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
              <span>Giá: Miễn phí mượn</span>
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-slate-400" />
              <span>NXB: {book.publishingCompany || book.publisher || 'Không rõ'}</span>
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-slate-400" />
              <span>{book.publishYear ? `Năm ${book.publishYear}` : 'Năm chưa rõ'}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Tác giả</p>
                <p className="mt-3 text-base font-semibold text-slate-900">{book.author}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Thể loại</p>
                <p className="mt-3 text-base font-semibold text-slate-900">{book.category || 'Chưa rõ'}</p>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Mô tả</p>
              <p className="mt-3 text-sm leading-7 text-slate-700">{book.description || 'Chưa có mô tả.'}</p>
            </div>
          </div>
          <div className="space-y-5 rounded-[2rem] bg-slate-900 p-5 text-white sm:p-6">
            <img src={imageUrl} alt={book.title} className="h-[120px] w-full rounded-[1.5rem] object-cover shadow-xl" />
            <div className="space-y-1">
              <p className="text-sm uppercase tracking-[0.25em] text-sky-300">Tình trạng sách</p>
              <p className="text-2xl font-semibold text-white">{book.quantity > 0 ? 'Còn sách' : 'Hết sách'}</p>
              <p className="text-sm text-slate-300">{book.quantity} bản có sẵn</p>
            </div>
            <button
              onClick={handleBorrow}
              disabled={!auth.user || auth.user.role === 'admin' || book.quantity <= 0}
              className="w-full rounded-full bg-sky-500 px-5 py-3 text-base font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-500"
            >
              {auth.user?.role === 'admin' ? 'Admin không mượn' : book.quantity > 0 ? 'Yêu cầu mượn sách' : 'Hết sách'}
            </button>
            <p className="text-sm text-slate-300">
              {auth.user ? (auth.user.role === 'admin' ? 'Admin sử dụng trang quản lý để duyệt yêu cầu.' : 'Yêu cầu mượn sách sẽ cần admin xác nhận trước khi được duyệt.') : 'Đăng nhập để gửi yêu cầu mượn sách.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
