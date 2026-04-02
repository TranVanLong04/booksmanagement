import { useEffect, useState } from 'react';
import { createBook, deleteBook, getBooks, updateBook } from '../services/api';

const initialForm = { title: '', author: '', category: '', quantity: '', image: '', imageFile: null, description: '', publishYear: '', pages: '', language: '', publishingCompany: '' };

export default function ManageBooks() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const loadBooks = async () => {
    try {
      const response = await getBooks('');
      setBooks(response.data);
    } catch (error) {
      alert('Không thể tải danh sách sách');
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      if (key === 'quantity') formData.append(key, Number(form.quantity));
      else if (key === 'imageFile') {
        if (form.imageFile) formData.append('imageFile', form.imageFile);
      } else if (form[key] !== null) {
        formData.append(key, form[key]);
      }
    });

    try {
      if (editingId) {
        await updateBook(editingId, formData);
        alert('Cập nhật sách thành công');
      } else {
        await createBook(formData);
        alert('Thêm sách thành công');
      }
      setForm(initialForm);
      setEditingId(null);
      loadBooks();
    } catch (error) {
      alert(error.response?.data?.message || 'Lưu thất bại');
    }
  };

  const handleEdit = (book) => {
    setEditingId(book.id);
    setForm({
      title: book.title,
      author: book.author,
      category: book.category,
      quantity: book.quantity.toString(),
      image: book.image || '',
      imageFile: null,
      description: book.description || '',
      publishYear: book.publishYear?.toString() || '',
      pages: book.pages?.toString() || '',
      language: book.language || '',
      publishingCompany: book.publishingCompany || '',
    });
  };

  const handleDelete = async (id) => {
    if (!confirm('Bạn có chắc muốn xóa sách này?')) return;
    try {
      await deleteBook(id);
      loadBooks();
    } catch (error) {
      alert('Xóa sách thất bại');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow">
        <h1 className="text-3xl font-semibold">Quản lý sách</h1>
        <p className="mt-2 text-slate-600">Thêm, sửa và xóa sách trong thư viện.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 shadow space-y-4">
          <h2 className="text-xl font-semibold">{editingId ? 'Chỉnh sửa sách' : 'Thêm sách mới'}</h2>
          <label className="block text-sm font-medium text-slate-700">Tiêu đề</label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500"
          />
          <label className="block text-sm font-medium text-slate-700">Tác giả</label>
          <input
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500"
          />
          <label className="block text-sm font-medium text-slate-700">Thể loại bìa</label>
          <input
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            placeholder="hard hoặc soft"
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500"
          />
          <label className="block text-sm font-medium text-slate-700">Ảnh bìa (Tải lên file)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setForm({ ...form, imageFile: e.target.files[0] })}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500"
          />
          {form.image && !form.imageFile && (
            <p className="text-sm text-slate-500 italic mt-1">Sách đang có sẵn bìa, tải lên file mới sẽ ghi đè ảnh cũ.</p>
          )}
          <label className="block text-sm font-medium text-slate-700">Năm xuất bản</label>
          <input
            type="number"
            value={form.publishYear}
            onChange={(e) => setForm({ ...form, publishYear: e.target.value })}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500"
          />
          <label className="block text-sm font-medium text-slate-700">Số trang</label>
          <input
            type="number"
            value={form.pages}
            onChange={(e) => setForm({ ...form, pages: e.target.value })}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500"
          />
          <label className="block text-sm font-medium text-slate-700">Ngôn ngữ</label>
          <input
            value={form.language}
            onChange={(e) => setForm({ ...form, language: e.target.value })}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500"
          />
          <label className="block text-sm font-medium text-slate-700">Công ty xuất bản</label>
          <input
            value={form.publishingCompany}
            onChange={(e) => setForm({ ...form, publishingCompany: e.target.value })}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500"
          />
          <label className="block text-sm font-medium text-slate-700">Số lượng</label>
          <input
            type="number"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500"
          />
          <label className="block text-sm font-medium text-slate-700">Mô tả</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-sky-500"
            rows="4"
          />
          <button className="w-full rounded-2xl bg-slate-800 px-4 py-3 text-white hover:bg-slate-700">
            {editingId ? 'Cập nhật sách' : 'Thêm sách'}
          </button>
        </form>
        <div className="rounded-3xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold">Danh sách sách</h2>
          <div className="mt-4 space-y-3">
            {books.map((book) => (
              <div key={book.id} className="rounded-3xl border border-slate-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{book.title}</h3>
                    <p className="text-sm text-slate-600">{book.author}</p>
            {book.image && (
              <p className="text-xs text-slate-500 mt-1">Ảnh bìa đã lưu</p>
            )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(book)}
                      className="rounded-xl bg-sky-500 px-3 py-2 text-white hover:bg-sky-400"
                    >
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(book.id)}
                      className="rounded-xl bg-rose-500 px-3 py-2 text-white hover:bg-rose-400"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
