import React from 'react';

export default function About() {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto mt-10">
      <h2 className="text-3xl font-bold mb-6 text-slate-800 text-center">Thông tin cá nhân</h2>
      <div className="space-y-4 text-lg border border-slate-200 rounded-lg p-6 bg-slate-50">
        <div className="flex border-b border-slate-200 pb-3">
          <span className="w-1/3 font-bold text-slate-700">Họ tên sinh viên:</span>
          <span className="w-2/3 text-slate-900 font-medium">Nguyễn Văn A (Cần thay đổi)</span>
        </div>
        <div className="flex border-b border-slate-200 py-3">
          <span className="w-1/3 font-bold text-slate-700">Mã số sinh viên:</span>
          <span className="w-2/3 text-slate-900 font-medium">123456789 (Cần thay đổi)</span>
        </div>
        <div className="flex pt-3">
          <span className="w-1/3 font-bold text-slate-700">Lớp:</span>
          <span className="w-2/3 text-slate-900 font-medium">IT01 (Cần thay đổi)</span>
        </div>
      </div>
      <div className="mt-8 text-center text-md text-slate-500 italic">
        Trang thông tin dành cho việc đánh giá & kiểm tra sản phẩm.
      </div>
    </div>
  );
}
