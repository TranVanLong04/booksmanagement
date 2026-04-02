import { useEffect, useState } from 'react';
import { approveRequest, getReturnRequests } from '../services/api';

export default function ManageBorrow() {
  const [requests, setRequests] = useState([]);

  const loadRequests = async () => {
    try {
      const response = await getReturnRequests();
      setRequests(response.data);
    } catch (error) {
      alert('Không thể tải yêu cầu trả sách');
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleApprove = async (borrow_id) => {
    try {
      await approveRequest(borrow_id);
      alert('Đã duyệt yêu cầu');
      loadRequests();
    } catch (error) {
      alert(error.response?.data?.message || 'Duyệt thất bại');
    }
  };

  return (
    <div className="rounded-3xl bg-white p-8 shadow">
      <h1 className="mb-6 text-3xl font-semibold">Quản lý yêu cầu mượn/ trả sách</h1>
      {requests.length === 0 ? (
        <p className="text-slate-600">Hiện chưa có yêu cầu cần duyệt.</p>
      ) : (
        <div className="space-y-4">
          {requests.map((request) => (
            <div key={request.id} className="rounded-3xl border border-slate-200 p-4 bg-slate-50">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-semibold">{request.book_title}</h2>
                  <p className="text-sm text-slate-600">Người dùng: {request.user_name}</p>
                  <p className="text-sm text-slate-600">Ngày gửi yêu cầu: {request.borrowDate ? new Date(request.borrowDate).toLocaleDateString('vi-VN') : 'Chưa rõ'}</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">Trạng thái: {request.status === 'pending' || request.status === '' ? 'Yêu cầu mượn' : request.status === 'return_requested' ? 'Yêu cầu trả' : request.status === 'success' ? 'Đang mượn' : request.status === 'cancel' ? 'Đã trả' : 'Đã trả'}</p>
                </div>
                <button
                  onClick={() => handleApprove(request.id)}
                  className="rounded-xl bg-sky-600 px-4 py-2 text-white hover:bg-sky-500"
                >
                  {request.status === 'pending' || request.status === '' ? 'Duyệt mượn' : request.status === 'success' ? 'Trả sách' : 'Xác nhận trả'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
