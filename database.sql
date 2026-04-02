SET NAMES 'utf8mb4';
CREATE DATABASE IF NOT EXISTS booksmanagement CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE booksmanagement;

DROP TABLE IF EXISTS otps;
DROP TABLE IF EXISTS apikeys;
DROP TABLE IF EXISTS historybooks;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS borrow_records;
drop table if exists books;

-- ======================================================
-- Table structure for table `users`
-- ======================================================
CREATE TABLE `users` (
  `id` CHAR(36) NOT NULL,
  `avatar` VARCHAR(255) DEFAULT NULL,
  `fullName` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(255) DEFAULT NULL,
  `address` VARCHAR(255) DEFAULT NULL,
  `email` VARCHAR(255) NOT NULL,
  `password` VARCHAR(255) DEFAULT NULL,
  `role` ENUM('admin', 'user') NOT NULL DEFAULT 'user',
  `typeLogin` ENUM('google', 'email') NOT NULL,
  `idStudent` VARCHAR(255) DEFAULT NULL,
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ======================================================
-- Table structure for table `products`
-- ======================================================
CREATE TABLE `products` (
  `id` CHAR(36) NOT NULL,
  `image` VARCHAR(255) NOT NULL,
  `nameProduct` VARCHAR(255) NOT NULL,
  `description` TEXT DEFAULT NULL,
  `stock` INT(11) NOT NULL,
  `covertType` ENUM('hard', 'soft') NOT NULL,
  `publishYear` INT(11) NOT NULL,
  `pages` INT(11) NOT NULL,
  `language` VARCHAR(255) NOT NULL,
  `publisher` VARCHAR(255) NOT NULL,
  `publishingCompany` VARCHAR(255) NOT NULL,
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ======================================================
-- Table structure for table `apikeys`
-- ======================================================
CREATE TABLE `apikeys` (
  `id` CHAR(36) NOT NULL,
  `userId` CHAR(36) NOT NULL,
  `publicKey` TEXT NOT NULL,
  `privateKey` TEXT NOT NULL,
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL,
  PRIMARY KEY (`id`),
  KEY `userId` (`userId`),
  CONSTRAINT `apikeys_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ======================================================
-- Table structure for table `historybooks`
-- ======================================================
CREATE TABLE `historybooks` (
  `id` CHAR(36) NOT NULL,
  `userId` CHAR(36) NOT NULL,
  `fullName` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(255) DEFAULT NULL,
  `address` VARCHAR(255) DEFAULT NULL,
  `bookId` CHAR(36) NOT NULL,
  `borrowDate` DATETIME NOT NULL,
  `returnDate` DATETIME DEFAULT NULL,
  `status` ENUM('pending', 'success', 'return_requested', 'cancel') NOT NULL DEFAULT 'pending',
  `quantity` INT(11) NOT NULL DEFAULT 1,
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL,
  PRIMARY KEY (`id`),
  KEY `userId` (`userId`),
  KEY `bookId` (`bookId`),
  CONSTRAINT `historybooks_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `historybooks_ibfk_2` FOREIGN KEY (`bookId`) REFERENCES `products` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ======================================================
-- Table structure for table `otps`
-- ======================================================
CREATE TABLE `otps` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(255) NOT NULL,
  `otp` VARCHAR(255) NOT NULL,
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ======================================================
-- Insert data into `users`
-- ======================================================
INSERT INTO `users` (`id`, `avatar`, `fullName`, `phone`, `address`, `email`, `password`, `role`, `typeLogin`, `idStudent`, `createdAt`, `updatedAt`) VALUES
('9c3d0516-2681-11f1-8612-005056c00001', NULL, 'Admin System', '0123456789', 'Hà Nội', 'admin@library.com', '$2b$10$3RdkbNrgdyy7KTqYi.LLH.Z/uKS7gKZah7xPq0AM2ctJpW/wa5RCy', 'admin', 'email', NULL, NOW(), NOW()),
('9c3d0516-2681-11f1-8612-005056c00002', NULL, 'Admin Long', '0353788379', 'Hà Nội', 'long13112004@gmail.com', '$2b$10$3RdkbNrgdyy7KTqYi.LLH.Z/uKS7gKZah7xPq0AM2ctJpW/wa5RCy', 'admin', 'email', NULL, NOW(), NOW()),
('9c3d1539-2681-11f1-8612-005056c00001', NULL, 'Nguyễn Văn A', '0987654321', 'Hồ Chí Minh', 'user@example.com', '$2b$10$3RdkbNrgdyy7KTqYi.LLH.Z/uKS7gKZah7xPq0AM2ctJpW/wa5RCy', 'user', 'email', 'SV001', NOW(), NOW());
INSERT INTO `users`
(`id`, `avatar`, `fullName`, `phone`, `address`, `email`, `password`, `role`, `typeLogin`, `idStudent`, `createdAt`, `updatedAt`)
VALUES
(UUID(), NULL, 'Admin Long Tran', '0353788377', 'Hà Nội', 'longtran13112004@gmail.com', '$2b$10$Le14JTn7JhvB1yuFyotptec6WrH1S9pJId5K8zynmBgqDNu/L7KUu', 'admin', 'email', NULL, NOW(), NOW());

-- ======================================================
-- Insert data into `products`
-- ======================================================
INSERT INTO `products` (`id`, `image`, `nameProduct`, `description`, `stock`, `covertType`, `publishYear`, `pages`, `language`, `publisher`, `publishingCompany`, `createdAt`, `updatedAt`) VALUES
('24e96aa4-57b5-4077-9827-a9543fd83d12', 'https://via.placeholder.com/400x520?text=L%E1%BB%AC+Kh%C3%A1ch+Ven+%C4%90%C6%B0%E1%BB%9Dng', 'LỬ KHÁCH VEN ĐƯỜNG - Tâm An', 'Mỗi một người bước đến cuộc đời mình đều có ý nghĩa và giá trị khác nhau. Họ như là một lữ khách, dù cho có ở lại với mình đến hết cuộc đời hay không.', 250, 'soft', 2019, 300, 'Tiếng Việt', 'Nhà Xuất Bản Văn Học', 'SBOOKS', NOW(), NOW()),
('281219e4-fca7-4365-8ee2-b8057d2eb4f4', 'https://via.placeholder.com/400x520?text=G%C3%B3c+S%C3%A2n+V%C3%A0+Kho%E1%BA%A3ng+Tr%E1%BB%9Di', 'Góc Sân Và Khoảng Trời - Thơ Trần Đăng Khoa', 'Nhà thơ Trần Đăng Khoa đã từng được mệnh danh là thần đồng thơ, được Nhà nước trao tặng Giải thưởng Nhà nước đợt I về Văn học nghệ thuật năm 2001 cho ba tập thơ.', 120, 'hard', 2020, 120, 'Tiếng Việt', 'Nhà Xuất Bản Văn Học', 'Huy Hoàng Bookstore', NOW(), NOW()),
('5842072c-444e-43b1-93e4-99ab547bbf4a', 'https://via.placeholder.com/400x520?text=D%E1%BA%A0U+C%C3%93+RA+%C4%90I+V%E1%BA%BBN+S%E1%BA%BE+C%C6%A0%C6%A0I', 'DẦU CÓ RA ĐI VẪN SẼ CƯỜI - Mộc Trầm', 'Chỉ muốn rằng, quyển sách này sẽ chạm đến trái tim của những con người đã từng lạc bước ngoài kia và cả những người trẻ đang chập chững bước vào đời.', 100, 'soft', 2020, 250, 'Tiếng Việt', 'Nhà Xuất Bản Thế Giới', 'SBOOKS', NOW(), NOW()),
('721a6471-c766-4f26-86a4-15db502fce19', 'https://via.placeholder.com/400x520?text=V%C3%A0+r%E1%BB%AFi+n%C3%BAi+v%E1%BB%9Bi', 'Và rồi núi vọng', 'Abdullah và Pari sống cùng cha, mẹ kế và em khác mẹ trong ngôi làng nhỏ xác xơ Shadbagh, nơi đói nghèo và mùa đông khắc nghiệt luôn chực chờ cướp đi sinh mệnh lũ trẻ.', 50, 'hard', 2021, 500, 'Tiếng Việt', 'Nhà Xuất Bản Hội Nhà Văn', 'Nhã Nam', NOW(), NOW()),
('97647b3d-8fc9-4742-9913-437bd411e31b', 'https://via.placeholder.com/400x520?text=Thuy%E1%BB%81n', 'Thuyền', 'Thuyền là hành trình vượt biển của một người Việt vào những năm 80 của thế kỷ trước. Những dòng hồi ức đan xen cho người đọc hình dung được hoàn cảnh, bối cảnh một người di tản trái phép.', 20, 'hard', 2021, 140, 'Tiếng Việt', 'Nhà Xuất Bản Phụ Nữ Việt Nam', 'Nhà xuất bản Phụ Nữ Việt Nam', NOW(), NOW()),
('9be83b18-8b8d-49b5-ba0d-95dc8f87bdce', 'https://via.placeholder.com/400x520?text=Ng%C6%B0%E1%BB%9Di+Ăn+Chay', 'Người Ăn Chay', 'Câu chuyện bắt đầu với Yeong-hye, một phụ nữ nội trợ tại Seoul, bình thường đến mức không ai chú ý. Một đêm, bị ám ảnh bởi giấc mơ đầy máu và bạo lực, cô tuyên bố sẽ không ăn thịt nữa.', 100, 'hard', 2023, 150, 'Tiếng Việt', 'Nhà Xuất Bản Hà Nội', 'Nhã Nam', NOW(), NOW()),
('9d4f6db1-def8-48f3-92f9-dc86da820bc9', 'https://via.placeholder.com/400x520?text=B%E1%BA%A5t+Tu%E1%BB%85n+-+T%E1%BA%ADp+3', 'Bất Tuẫn - Tập 3', 'Có lẽ, khi đã yêu thương thật lòng, chuyện tình cảm không còn là điều có thể giấu cho riêng mình.', 140, 'hard', 2024, 300, 'Tiếng Việt', 'Nhà Xuất Bản Hà Nội', 'Daisybooks', NOW(), NOW()),
('a0e2436b-a582-4ea3-8a17-b7b8530661e7', 'https://via.placeholder.com/400x520?text=Th%E1%BA%BF+Gi%E1%BB%9Bi+Otome+Game+Th%E1%BA%A5t+Kh%E1%BA%A3+Nghi%E1%BB%87t+V%E1%BB%9Bi+Nh%C3%A2n+V%E1%BB%87t+Qu%E1%BA%A7n+Ch%C3%BAbng+-+T%E1%BA%ADp+13', 'Thế Giới Otome Game Thật Khắc Nghiệt Với Nhân Vật Quần Chúng - Tập 13', 'Cuối cùng, chiến tranh với Đế quốc cũng nổ ra. Hậu duệ của nhân loại cũ và nhân loại mới lao vào trận chiến sinh tử, không bên nào chịu lùi bước.', 100, 'soft', 2021, 150, 'Tiếng Việt', 'Nhà Xuất Bản Thế Giới', 'Tsuki LightNovel', NOW(), NOW()),
('c7e9d499-2b8e-49a8-a5e1-4d038f86e3dc', 'https://via.placeholder.com/400x520?text=%C4%90i%E1%BB%81u+K%E1%BB%B9+Di%E1%BB%85u+C%E1%BB%A7a+Ti%E1%BB%87m+T%E1%BA%ADp+H%C3%A1+NAMIYA', 'Điều Kỳ Diệu Của Tiệm Tạp Hóa NAMIYA', 'Một đêm vội vã lẩn trốn sau phi vụ khoắng đồ nhà người, Atsuya, Shota và Kouhei đã rẽ vào lánh tạm trong một căn nhà hoang bên con dốc vắng người qua lại.', 100, 'hard', 2018, 250, 'Tiếng Việt', 'Nhà Xuất Bản Hội Nhà Văn', 'Nhã Nam', NOW(), NOW()),
('fbff4d7a-7007-48b0-8c47-0b99d336cb3d', 'https://via.placeholder.com/400x520?text=C%E1%BB%99i+R%E1%BB%83', 'Cội Rễ', 'Trên tấm thảm rộng lớn của lịch sử nhân loại, có những tác phẩm văn học đã vượt qua các đường biên giới, chạm tới trái tim độc giả ở những thời đại và địa điểm khác nhau.', 100, 'hard', 2019, 150, 'Tiếng Việt', 'Nhà Xuất Bản Văn Học', 'Hải Đăng', NOW(), NOW());

-- ======================================================
-- Insert data into `historybooks`
-- ======================================================
INSERT INTO `historybooks` (`id`, `userId`, `fullName`, `phone`, `address`, `bookId`, `borrowDate`, `returnDate`, `status`, `quantity`, `createdAt`, `updatedAt`) VALUES
('9c3e9a96-2681-11f1-8612-005056c00001', '9c3d1539-2681-11f1-8612-005056c00001', 'Nguyễn Văn A', '0987654321', 'Hồ Chí Minh', '24e96aa4-57b5-4077-9827-a9543fd83d12', NOW(), NULL, 'pending', 1, NOW(), NOW());

-- ======================================================
-- Insert data into `apikeys` (empty)
-- ======================================================

-- ======================================================
-- Insert data into `otps` (empty)
-- ======================================================

-- ======================================================
-- Display all tables information
-- ======================================================
SELECT 'Database setup completed successfully!' AS Status;
SELECT COUNT(*) AS TotalUsers FROM users;
SELECT COUNT(*) AS TotalProducts FROM products;
SELECT COUNT(*) AS TotalHistoryBooks FROM historybooks;
