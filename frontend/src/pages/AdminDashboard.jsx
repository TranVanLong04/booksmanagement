import { useEffect, useState } from 'react';
import { getBooks, getUsers, getHistory } from '../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ books: 0, users: 0, borrowRecords: 0 });

  useEffect(() => {
    const load = async () => {
      try {
        const [books, users, history] = await Promise.all([getBooks(''), getUsers(), getHistory()]);
        setStats({ books: books.data.length, users: users.data.length, borrowRecords: history.data.length });
      } catch (error) {
        console.error('Dashboard load failed', error);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow">
        <h1 className="text-3xl font-semibold">Bảng điều khiển Admin</h1>
        <p className="mt-2 text-slate-600">Tổng quan nhanh về quản lý thư viện.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-6 shadow">
          <p className="text-sm uppercase text-slate-500">Tổng số sách</p>
          <p className="mt-3 text-4xl font-bold">{stats.books}</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow">
          <p className="text-sm uppercase text-slate-500">Tổng số người dùng</p>
          <p className="mt-3 text-4xl font-bold">{stats.users}</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow">
          <p className="text-sm uppercase text-slate-500">Bản ghi mượn</p>
          <p className="mt-3 text-4xl font-bold">{stats.borrowRecords}</p>
        </div>
      </div>
    </div>
  );
}
