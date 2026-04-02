import React, { useState, useEffect } from 'react';
import { getProfile } from '../services/api';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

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

  if (loading) return <div className="p-8 text-center text-slate-500">Đang tải thông tin...</div>;
  if (!profile) return <div className="p-8 text-center text-red-500">Không thể tải thông tin user.</div>;

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-3xl mx-auto mt-10">
      <div className="flex items-center space-x-6 mb-8 border-b pb-6">
        <div className="h-24 w-24 rounded-full bg-sky-500 text-white flex items-center justify-center text-4xl font-bold">
          {profile.fullName?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-3xl font-bold text-slate-800">{profile.fullName}</h2>
          <p className="text-slate-500 text-lg">{profile.role === 'admin' ? 'Quản trị viên' : 'Hội viên'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg">
        <div>
          <span className="block text-sm font-semibold text-slate-500 mb-1">Email</span>
          <span className="text-slate-800">{profile.email}</span>
        </div>
        <div>
          <span className="block text-sm font-semibold text-slate-500 mb-1">Số điện thoại</span>
          <span className="text-slate-800">{profile.phone || 'Chưa cập nhật'}</span>
        </div>
        <div>
          <span className="block text-sm font-semibold text-slate-500 mb-1">Địa chỉ</span>
          <span className="text-slate-800">{profile.address || 'Chưa cập nhật'}</span>
        </div>
        <div>
          <span className="block text-sm font-semibold text-slate-500 mb-1">Mã số sinh viên</span>
          <span className="text-slate-800">{profile.idStudent || 'Chưa cập nhật'}</span>
        </div>
        <div>
          <span className="block text-sm font-semibold text-slate-500 mb-1">Phương thức đăng nhập</span>
          <span className="text-slate-800 capitalize">{profile.typeLogin}</span>
        </div>
        <div>
          <span className="block text-sm font-semibold text-slate-500 mb-1">Ngày tham gia</span>
          <span className="text-slate-800">{new Date(profile.createdAt).toLocaleDateString('vi-VN')}</span>
        </div>
      </div>
    </div>
  );
}
