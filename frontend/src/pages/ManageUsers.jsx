import { useEffect, useState } from 'react';
import { getUsers } from '../services/api';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    try {
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      alert('Không thể tải danh sách người dùng');
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="rounded-3xl bg-white p-8 shadow">
      <h1 className="mb-6 text-3xl font-semibold">Quản lý người dùng</h1>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] divide-y divide-slate-200 text-left text-sm">
          <thead>
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Tên</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Vai trò</th>
              <th className="px-4 py-3">Ngày tạo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">{user.id}</td>
                <td className="px-4 py-3">{user.name}</td>
                <td className="px-4 py-3">{user.email}</td>
                <td className="px-4 py-3 capitalize">{user.role}</td>
                <td className="px-4 py-3">{new Date(user.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
