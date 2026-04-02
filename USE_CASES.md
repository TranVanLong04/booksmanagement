# Biểu Đồ Use Case Tổng Thể Hệ Thống Quản Lý Thư Viện

Dưới đây là biểu đồ Use Case mô phỏng toàn bộ các tính năng hiện có trong dự án của bạn từ góc nhìn của các Actor khác nhau.

```mermaid
flowchart LR
    %% Định nghĩa Actors
    Guest([Khách Vãng Lai])
    User([Sinh Viên / Người mượn])
    Admin([Quản Trị Viên])

    %% Ranh giới Hệ Thống
    subgraph "Hệ Thống Quản Lý Thư Viện"
        direction TB
        %% Auth
        UC_Auth(Đăng nhập / Đăng ký)
        
        %% Sách
        UC_BrowseBooks(Xem danh sách Sách)
        UC_SearchBooks(Tìm kiếm & Lọc Sách)
        UC_ViewDetail(Xem chi tiết Sách)

        %% User
        UC_Profile(Cập nhật Thông tin & Thay đổi MK)
        UC_Borrow(Gửi yêu cầu Mượn sách)
        UC_ReturnReq(Gửi yêu cầu Trả sách)
        UC_History(Xem Lịch sử mượn trả)

        %% Admin
        UC_Dashboard(Xem thống kê Dashboard)
        UC_ManageBooks(Quản lý thông tin Sách)
        UC_UploadImg(Upload/Thay đổi Ảnh bìa)
        UC_ManageUsers(Quản lý danh sách Người dùng)
        UC_ProcessBorrow(Duyệt/Từ chối Đơn mượn sách)
        UC_ConfirmReturn(Xác nhận Đã hoàn trả sách)
    end

    %% Liên kết Actor -> Guests
    Guest --> UC_Auth
    Guest --> UC_BrowseBooks
    Guest --> UC_SearchBooks
    Guest --> UC_ViewDetail

    %% Liên kết Actor -> User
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

    style Guest fill:#f9f,stroke:#333,stroke-width:2px
    style User fill:#bbf,stroke:#333,stroke-width:2px
    style Admin fill:#bfb,stroke:#333,stroke-width:2px
```

---

## Ý Nghĩa Và Kịch Bản Phân Nhóm (Use Case Specifications)

### 1. Phân quyền: Khách Vãng Lai (Guest)
Nhóm tính năng phục vụ người dùng cơ bản chưa phân định danh tính trên web.
* **Đăng ký / Đăng nhập**: Form xác thực và thêm tài khoản học sinh.
* **Khám phá và Xem sách**: Chỉ cấp phép xem toàn bộ tủ sách, tìm nhanh bằng Filter và đọc phần tóm tắt chi tiết (mô tả, số lượng) nhưng **không thể bấm nút Mượn**.

### 2. Phân quyền: Sinh Viên / Độc giả (User)
Khởi chạy khi trạng thái JWT ghi nhận `role: 'user'`. Nhóm này thừa kế toàn bộ tính năng của Guest cộng thêm:
* **Cập nhật nội dung cá nhân**: Nhập ID Thẻ Sinh Viên, Cập nhật thông tin giao tiếp và Email của cá nhân (Trang `/about`).
* **Tiến hành Mượn sách**: Tạo lệnh Request vay mượn gửi vào Admin, trong giai đoạn này trạng thái chờ sẽ là `pending`. Người dùng chờ Admin xét duyệt. Lệnh bị kìm hãm nếu tồn kho (Stock) đã hết (< 0).
* **Kết thúc vòng lặp (Trả sách)**: Người dùng chủ động "gõ cửa" bằng nút bấm yêu cầu Trả sách, sinh ra tag trạng thái chờ trả là `pending_return`.
* **Trích xuất nhật ký**: Nắm vòng đời của bất kì quyển sách nào đã lướt qua (Danh sách nằm trong Menu Lịch sử mượn).

### 3. Phân quyền cao: Quản Trị Viên (Admin)
Khởi chạy khi trạng thái JWT ghi nhận `role: 'admin'`. Nhóm sở hữu phân vùng Quản Trị (Dashboard/CMS) riêng lẽ:
* **Hệ thống Dashboard**: Thu thập toàn bộ Analytics (Biểu đồ, tổng sản lượng, số user đăng ký...).
* **Module Tài Khoản (User)**: Ngăn chặn những tài khoản độc hại hoặc kiểm duyệt thông tin nhân sự.
* **Module Kho Sách (Books)**: Quyền tạo mới thực thể Sách (Bao gồm chức năng đặc biệt Tải file ảnh thực tế trực tiếp lưu lên ổ cứng server), Sửa đổi Mô tả/Thể loại/Kho hoặc thẳng tay Xoá đầu sách.
* **Module Kiểm Duyệt Đơn (Borrow Request Manager)**: Có trách nhiệm tối đa với quy trình cho ra khỏi thư viện: Chọn **Duyệt** hoặc **Huỷ**.
* **Xác Chờ Hoàn Bàn**: Sinh viên đem sách trực tiếp lên, Admin click dòng xác thực lấy lại được sách trạng thái sẽ trả sang `returned`. Không tính quá hạn.
