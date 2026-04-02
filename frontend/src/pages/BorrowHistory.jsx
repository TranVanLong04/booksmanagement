import { useEffect, useState } from 'react';
import { getHistory, requestReturn, approveRequest } from '../services/api';

export default function BorrowHistory({ auth }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const response = await getHistory();
      setHistory(response.data);
    } catch (error) {
      alert('Không thể tải lịch sử mượn.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleRequestReturn = async (borrow) => {
    if (!borrow) return;
    const validReturnStatuses = ['borrowed', 'success'];
    if (!validReturnStatuses.includes(borrow.status)) return;
    try {
      await requestReturn(borrow.id);
      alert('Yêu cầu trả sách đã được gửi.');
      loadHistory();
    } catch (error) {
      alert(error.response?.data?.message || 'Gửi yêu cầu thất bại');
    }
  };

  const handleApprove = async (borrow) => {
    try {
      await approveRequest(borrow.id);
      alert('Đã xử lý yêu cầu.');
      loadHistory();
    } catch (error) {
      alert(error.response?.data?.message || 'Xử lý yêu cầu thất bại');
    }
  };

  return (
    <div>
      <h1 className="mb-4 text-3xl font-semibold">Lịch sử mượn sách</h1>
      <div className="space-y-4">
        {loading ? (
          <div className="rounded-3xl bg-white p-8 shadow">Đang tải lịch sử mượn...</div>
        ) : history.length === 0 ? (
          <div className="rounded-3xl bg-white p-8 shadow">Chưa có bản ghi mượn nào.</div>
        ) : (
          history.map((record) => (
            <div key={record.id} className="rounded-3xl bg-white p-5 shadow">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold">{record.title}</h2>
                  <p className="text-sm text-slate-600">Tác giả: {record.author}</p>
                  <p className="text-sm text-slate-600">Tình trạng: {
                      record.status === 'pending' || record.status === ''
                      ? 'Đang chờ duyệt'
                      : ['success', 'borrowed'].includes(record.status)
                      ? 'Đang mượn'
                      : record.status === 'return_requested'
                      ? 'Yêu cầu trả'
                      : ['cancel', 'returned'].includes(record.status)
                      ? 'Đã trả'
                      : 'Đã trả'
                  }</p>
                </div>
                <div className="text-right text-sm text-slate-500">
                  <p>Ngày mượn: {record.borrowDate ? new Date(record.borrowDate).toLocaleDateString('vi-VN') : 'Chưa rõ'}</p>
                  <p>Ngày trả: {record.returnDate ? new Date(record.returnDate).toLocaleDateString('vi-VN') : 'Chưa trả'}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {(['success', 'borrowed'].includes(record.status)) && auth.user?.role !== 'admin' && (
                  <button
                    onClick={() => handleRequestReturn(record)}
                    className="rounded-xl bg-slate-800 px-4 py-2 text-white hover:bg-slate-700"
                  >
                    Trả sách
                  </button>
                )}
                {auth.user?.role === 'admin' && (record.status === 'pending' || record.status === 'return_requested' || record.status === 'success' || record.status === '') && (
                  <button
                    onClick={() => handleApprove(record)}
                    className="rounded-xl bg-sky-600 px-4 py-2 text-white hover:bg-sky-500"
                  >
                    {record.status === 'pending' || record.status === '' ? 'Duyệt mượn' : record.status === 'success' ? 'Trả sách' : 'Xác nhận trả'}
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
