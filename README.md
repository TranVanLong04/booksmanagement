# 📚 Hệ Thống Quản Lý Thư Viện DAU (Library Management System)

> Đồ án môn học thiết kế và phát triển: Xây dựng hệ thống backend, frontend kết nối database thực, và triển khai toàn diện trên Docker & Docker Compose.

---

## 🚀 Giới thiệu (Introduction)
Dự án Quản Lý Thư Viện là một ứng dụng Web Fullstack hiện đại cho phép quản trị viên (Admin) quản lý đầu sách, kiểm duyệt các yêu cầu mượn trả sách, và cung cấp một giao diện thân thiện cho sinh viên (User) để tìm kiếm sách, thực hiện theo dõi kho thư viện và cập nhật hồ sơ cá nhân.

## 🛠 Công nghệ sử dụng (Tech Stack)
- **Frontend**: React.js, Vite, Tailwind CSS, Axios, React Router Dom.
- **Backend**: Node.js, Express.js, JWT, bcryptjs, Multer (xử lý file upload).
- **Database**: MySQL 8.0.
- **DevOps**: Docker, Docker Compose.

---

## ✨ Tính năng chính (Key Features)

### Dành cho Sinh viên (User)
- 🔒 **Xác thực**: Đăng ký, đăng nhập an toàn bằng mã hóa mật khẩu và Token JWT.
- 👤 **Trang thông tin cá nhân (`/about`)**: Đọc dữ liệu trực tiếp từ Database và cập nhật họ tên, số điện thoại, địa chỉ, mã số sinh viên.
- 📖 **Khám phá thư viện**: Xem danh sách toàn bộ sách, tìm kiếm sách, duyệt theo phân loại bìa.
- 🛒 **Mượn & Trả sách**: Tạo yêu cầu mượn sách, gửi thông báo xin trả sách khi đã mượn thành công.
- 📜 **Lịch sử**: Xem lại nhật ký toàn bộ vòng đời mượn và trả sách của bản thân.

### Dành cho Quản trị viên (Admin)
- 📊 **Dashboard quản trị**: Xem tổng quát sách đang lưu hành, lịch sử mượn trả toàn hệ thống.
- 📚 **Quản lý sách**: Thêm mới (hỗ trợ upload ảnh bìa trực tiếp lưu vào local folder `uploads`), sửa và xóa sách.
- 👥 **Quản lý hệ thống người dùng**: Xem danh sách các sinh viên đã gia nhập thư viện.
- 📑 **Duyệt yêu cầu**: Phê duyệt hoặc từ chối đơn mượn sách, xác nhận trạng thái hoàn thành khi sinh viên trả sách.

### Tính năng hệ thống nâng cao
- 🩺 **Health Check API (`/health`)**: Cung cấp Status Endpoint `{ "status": "ok" }` cho phép các công cụ CI/CD kiểm tra sức khoẻ của Backend.
- 🔐 **Bảo mật**: Dữ liệu không hard-code, cơ sở dữ liệu ngăn chặn SQL Injection bằng phương thức `pool.query`, phân quyền Middleware cấp Server.

---

## 🐳 Hướng dẫn triển khai bằng Docker (Recommended)

Dự án có sẵn cấu hình `docker-compose.yml` để dễ dàng giả lập và triển khai 3 môi trường phân tách: Container Frontend, Container Backend, và Container Database.

### 1. Yêu cầu hệ thống
- Đã cài đặt Docker Desktop hoặc Docker Engine cùng với plugin Docker Compose.

### 2. Lệnh khởi chạy
Tại thư mục gốc của dự án, mở Terminal (hoặc PowerShell) và chạy lệnh:
```bash
docker compose up --build -d
```
Hệ thống sẽ kéo các Base Images, tự động Build mã nguồn và liên kết mạng (`networks`) nội bộ với nhau. Trong lần chạy đầu tiên, MySQL sẽ tự động chạy file `database.sql` để tạo cấu trúc bảng và chèn hàng loạt dữ liệu mẫu.

### 3. Cổng truy cập Web
- **Giao diện Frontend**: [http://localhost:8080](http://localhost:8080)
- **Backend API**: [http://localhost:5000](http://localhost:5000) (hoặc `/health` để kiểm tra mạng).
- **Database Server**: Đã được map cổng ra ngoài ở `localhost:3307` để bạn có thể kết nối công cụ như DBeaver, Navicat.

*(Khi muốn kết thúc hoặc giải phóng RAM, bạn chạy `docker compose down -v`)*.

---

## 💻 Hướng dẫn chạy môi trường cục bộ (Local Development)

Nếu bạn không sử dụng Docker, bạn có thể chạy tuần tự từng thành phần:

### 1. Database
- Cài đặt MySQL Server.
- Khởi tạo Data schema bằng cách kéo nội dung file `database.sql` và chạy.

### 2. Backend
```bash
cd backend
npm install
```
Tạo file `.env` bằng cách copy từ `.env.example` và thiết lập các biến sau:
- Môi trường: `PORT=5000`, `APP_NAME=BooksManagement`
- Kết nối: `DB_HOST=localhost`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- Auth: `JWT_SECRET`
```bash
npm run dev
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 📋 Tài khoản chạy thử mẫu (Demo Data)
Ứng dụng có sẵn dữ liệu test được thiết lập từ lúc import DB, bao gồm các đầu sách, category, và Users:

- **Tài khoản Admin**: `longadmin13112004@gmail.com` / `Longtran@204`
- **Tài khoản Sinh viên**: `longtran13112004@gmail.com` / `Longtran@204` hoặc tự tạo.

*(Lưu ý: Mật khẩu giải mã mặc định trong database mẫu là `password`, bạn cũng hoàn toàn có thể sử dụng màn "Đăng ký" ngoài giao diện để tạo một User của riêng bạn).*

---

## 📦 Push lên Docker Hub (Publish Images)
Khi dự án sẵn sàng để phân phối, bạn có thể đóng gói 2 node độc lập và đẩy lên Docker Hub:

```bash
docker login

# Push cho Backend
docker build -t your-username/books-backend ./backend
docker push your-username/books-backend

# Push cho Frontend
docker build -t your-username/books-frontend ./frontend
docker push your-username/books-frontend
```

---

## 🌴 Cấu trúc Git Workflow
Mã nguồn tuân thủ tiêu chuẩn làm việc nhóm Git, duy trì 3 phân nhánh chuẩn:
- `master` / `main`: Nhánh gốc chứa phiên bản ổn định nhất (Production).
- `develop`: Nhánh Integration gom các feature, chờ để Merge vào master.
- `feature/*`: Nhánh phát triển các tính năng độc lập lẻ (Frontend, DB, Backend).

Mỗi thay đổi đều có commit messages theo chuẩn _Conventional Commits_ (`feat`, `fix`, `chore`).