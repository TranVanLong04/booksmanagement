import React, { useState, useEffect } from 'react';
import { getProfile, updateProfile } from '../services/api';

export default function About() {
  const [profile, setProfile] = useState({
    fullName: '',
    phone: '',
    address: '',
    email: '',
    idStudent: '',
    role: '',
    typeLogin: '',
    createdAt: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    getProfile()
      .then((res) => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    updateProfile({
      fullName: profile.fullName,
      phone: profile.phone,
      address: profile.address,
      idStudent: profile.idStudent
    })
      .then((res) => {
        setMessage('Cập nhật thông tin thành công!');
        setSaving(false);
      })
      .catch((err) => {
        setMessage('Lỗi khi cập nhật thông tin.');
        setSaving(false);
      });
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Đang tải thông tin...</div>;
  if (!profile.email) return <div className="p-8 text-center text-red-500">Vui lòng đăng nhập để xem thông tin cá nhân.</div>;

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-3xl mx-auto mt-10 border border-slate-100">
      <h2 className="text-3xl font-bold mb-6 text-slate-800 text-center border-b pb-4">Thông tin cá nhân</h2>
      
      {message && (
        <div className={`p-4 mb-6 rounded-md text-center font-medium ${message.includes('thành công') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">Họ và tên</label>
            <input 
              type="text" name="fullName" value={profile.fullName || ''} onChange={handleChange} required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">Email (Không thể đổi)</label>
            <input 
              type="email" value={profile.email || ''} readOnly
              className="w-full px-4 py-2 border rounded-md bg-slate-100 text-slate-500 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">Số điện thoại</label>
            <input 
              type="text" name="phone" value={profile.phone || ''} onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Nhập số điện thoại"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">Địa chỉ</label>
            <input 
              type="text" name="address" value={profile.address || ''} onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Nhập địa chỉ của bạn"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">Mã số sinh viên (Tùy chọn)</label>
            <input 
              type="text" name="idStudent" value={profile.idStudent || ''} onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Nhập mã số sinh viên"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-2">Loại tài khoản & Ngày tạo</label>
            <div className="px-4 py-2 border rounded-md bg-slate-50 text-slate-600">
              {profile.role === 'admin' ? 'Quản trị viên' : 'Thành viên'} - Tham gia: {profile.createdAt ? new Date(profile.createdAt).toLocaleDateString('vi-VN') : ''}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t flex justify-end">
          <button 
            type="submit" disabled={saving}
            className="px-6 py-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-md transition disabled:opacity-50"
          >
            {saving ? 'Đang lưu...' : 'Lưu Thay Đổi'}
          </button>
        </div>
      </form>
    </div>
  );
}
