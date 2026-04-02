# Biểu Đồ Use Case Tổng Thể Hệ Thống Quản Lý Thư Viện

Dưới đây là biểu đồ Use Case mô phỏng toàn bộ các tính năng hiện có trong dự án của bạn với 2 phân quyền chính là **Admin** và **User**.

```mermaid
flowchart LR
    %% Định nghĩa Actors
    User([Sinh Viên / Người dùng])
    Admin([Quản Trị Viên])

    %% Ranh giới Hệ Thống
    subgraph "Hệ Thống Quản Lý Thư Viện"
        direction TB
        %% Khách / Sinh viên
        UC_Auth(Đăng nhập / Đăng ký)
        UC_BrowseBooks(Xem danh sách Sách)
        UC_SearchBooks(Tìm kiếm & Lọc Sách)
        UC_ViewDetail(Xem chi tiết Sách)
        
        %% Đặc quyền sinh viên đã đăng nhập
        UC_Profile(Cập nhật Thông tin cá nhân)
        UC_Borrow(Gửi yêu cầu Mượn sách)
        UC_ReturnReq(Gửi yêu cầu Trả sách)
        UC_History(Xem Lịch sử mượn trả)

        %% Admin
        UC_Dashboard(Xem thống kê Dashboard)
        UC_ManageBooks(Quản lý kho Sách: Thêm, Xóa, Sửa)
        UC_UploadImg(Upload/Thay đổi Ảnh bìa thực tế)
        UC_ManageUsers(Quản lý danh sách Người dùng)
        UC_ProcessBorrow(Duyệt/Từ chối Đơn mượn sách)
        UC_ConfirmReturn(Xác nhận Đã hoàn trả sách)
    end

    %% Liên kết Actor -> User
    User --> UC_Auth
    User --> UC_BrowseBooks
    User --> UC_SearchBooks
    User --> UC_ViewDetail
    User --> UC_Profile
    User --> UC_Borrow
    User --> UC_ReturnReq
    User --> UC_History

    %% Liên kết Actor -> Admin
    Admin --> UC_Dashboard
    Admin --> UC_ManageBooks
    UC_ManageBooks -. includes .-> UC_UploadImg
    Admin --> UC_ManageUsers
    Admin --> UC_ProcessBorrow
    Admin --> UC_ConfirmReturn

    style User fill:#bbf,stroke:#333,stroke-width:2px
    style Admin fill:#bfb,stroke:#333,stroke-width:2px
```

---

## Ý Nghĩa Và Kịch Bản Phân Nhóm (Use Case Specifications)

Hệ thống được thiết kế dành cho 2 Role (vai trò) cơ bản:

### 1. Phân quyền: Sinh Viên / Người mượn (User)
Khởi chạy khi trạng thái tài khoản là người dùng bình thường (`role: 'user'`). Nhóm này có quyền tự do khám phá và thao tác với các dịch vụ thư viện:
* **Đăng ký / Đăng nhập**: Form xác thực và tạo tài khoản cá nhân vào hệ thống.
* **Khám phá và Xem sách**: Cấp phép khám phá thư viện sách, tìm nhanh bằng bộ lọc (tiêu đề, phân loại, tác giả...) và đọc chi tiết.
* **Cập nhật nội dung cá nhân**: Nhập ID Mã Số Sinh Viên, Cập nhật thông tin giao tiếp (SĐT, Địa chỉ) và Họ tên (Tratng `/about`).
* **Tiến hành Mượn sách**: Tạo Request vay mượn gửi tới Admin. Trong giai đoạn này trạng thái chờ duyệt sẽ là `pending`. Lệnh bị chặn nếu tồn kho (Stock) đã hết (< 0).
* **Kết thúc vòng lặp (Trả sách)**: Người dùng chủ động gửi yêu cầu Trả sách hệ thống, thông báo trạng thái chờ trả `pending_return`.
* **Trích xuất nhật ký**: Nắm vòng đời của bất kì quyển sách nào bản thân đã từng tương tác (Lịch sử mượn trả).

### 2. Phân quyền: Quản Trị Viên (Admin)
Khởi chạy khi trạng thái JWT ghi nhận `role: 'admin'`. Sở hữu phân vùng Quản Trị (Dashboard) nội bộ tách biệt, bao gồm các khả năng:
* **Hệ thống Dashboard**: Thu thập toàn bộ số liệu tổng quan (tổng sản lượng sách, số dư tài khoản người dùng...).
* **Module Tài Khoản (User)**: Xem danh sách học sinh và kiểm duyệt thông tin nhân sự trong hệ thống.
* **Module Kho Sách (Books)**: Tạo mới sách thực thể (Hỗ trợ upload ảnh file, không cần lấy URL ngoài), Sửa đổi Mô tả, Thể loại, Dữ liệu tồn kho, hoặc thẳng tay Xoá đầu sách.
* **Module Kiểm Duyệt Đơn (Borrow Request Manager)**: Có trách nhiệm tối đa với quy trình mượn: Chọn **Duyệt** hoặc **Từ Chối** cho mượn.
* **Xác Chờ Hoàn Bàn**: Khi sinh viên hoàn trả vật lý ở phòng thư viện, Admin thao tác xác nhận để trạng thái đổi về `returned` và đóng quy trình.
