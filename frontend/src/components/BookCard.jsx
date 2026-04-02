import { Link } from 'react-router-dom';
import { getImageUrl } from '../utils/imageHelper';

export default function BookCard({ book, onBorrow, auth }) {
  const isLogged = Boolean(auth.user) && auth.user.role !== 'admin';
  const imageUrl = getImageUrl(book.image);
  return (
    <div className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <img src={imageUrl} alt={book.title} className="h-[120px] w-full object-cover" />
      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">{book.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{book.author}</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-600">{book.category || 'Sách'}</span>
        </div>
        <p className="min-h-[72px] text-sm leading-6 text-slate-600">
          {book.description
            ? `${book.description.slice(0, 120)}${book.description.length > 120 ? '...' : ''}`
            : 'Sách hay và thú vị đang chờ bạn khám phá.'}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
          <div>
            <p className="text-slate-900">{book.quantity} bản</p>
            <p className="text-xs text-slate-500">Còn trong kho</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500">NXB: {book.publishingCompany || book.publisher || 'Không rõ'}</p>
            <p className="text-xs text-slate-400">{book.publishYear ? `Năm ${book.publishYear}` : 'Năm chưa rõ'}</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to={`/books/${book.id}`}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-200"
          >
            Chi tiết
          </Link>
          {isLogged ? (
            <button
              onClick={() => onBorrow(book.id)}
              disabled={book.quantity <= 0}
              className="w-full rounded-full bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
            >
              {book.quantity > 0 ? 'Mượn sách' : 'Hết sách'}
            </button>
          ) : (
            <button
              disabled
              className="w-full rounded-full bg-slate-300 px-4 py-3 text-sm font-semibold text-white sm:w-auto"
            >
              {auth.user?.role === 'admin' ? 'Admin không mượn' : 'Đăng nhập để mượn'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
