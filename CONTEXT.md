Dưới đây là bản phác thảo chi tiết dự án LibManage – Hệ thống Quản lý Thư viện hiện đại, được cấu trúc theo đúng format bạn đã cung cấp:

1. Thông tin tổng quan (Project Context & Problems)
Tên dự án: LibManage – Hệ thống quản lý kho sách và mượn trả trực tuyến.
Bối cảnh (Context): Các thư viện truyền thống hoặc thư viện nội bộ (như tại trường đại học) gặp khó khăn trong việc tra cứu đầu sách và quản lý tình trạng sách thực tế. Người đọc mất thời gian đến tận nơi nhưng sách có thể đã được mượn hết.
Vấn đề (Problems):
Thất thoát & Quá hạn: Khó kiểm soát ai đang giữ sách nào và việc nhắc nhở trả sách thủ công rất kém hiệu quả.
Tra cứu khó khăn: Người dùng không biết chính xác vị trí kệ sách hoặc tình trạng sách (còn hay hết) trong thời gian thực.
Dữ liệu rời rạc: Việc quản lý bằng Excel hoặc sổ tay dễ dẫn đến sai lệch số lượng tồn kho.
2. Các vai trò trong hệ thống (Primary Actors/Roles)
Dựa trên cấu trúc NestJS, chúng ta sẽ phân quyền (RBAC - Role-Based Access Control) như sau:
Reader (Người mượn): Sinh viên/Độc giả có nhu cầu tìm kiếm sách, đặt chỗ (Reserve) và xem lịch sử mượn trả của cá nhân.
Librarian (Thủ thư): Người trực tiếp quản lý kho sách, phê duyệt yêu cầu mượn, xác nhận trả sách và kiểm tra tình trạng sách khi thu hồi.
Admin (Quản trị viên): Quản lý nhân sự (Librarian), thiết lập các quy định (số ngày mượn tối đa, tiền phạt quá hạn) và xem báo cáo thống kê.
3. Nghiệp vụ cốt lõi (Business Flow & Functional Requirements)
Hệ thống hoạt động như một nền tảng quản lý tài sản (Asset Management) với quy trình mượn trả khép kín.
Quy trình nghiệp vụ (Business Flow):
Độc giả tìm sách qua bộ lọc, nếu còn sách sẽ nhấn "Đăng ký mượn".
Hệ thống tạo một yêu cầu mượn (Loan Request) ở trạng thái Pending và trừ tạm thời số lượng sách khả dụng.
Độc giả đến quầy, Thủ thư quét mã (hoặc xác nhận ID), chuyển trạng thái sang Borrowed và ghi nhận ngày phải trả.
Khi Độc giả trả sách, Thủ thư kiểm tra hư tổn, xác nhận "Đã trả". Nếu quá hạn, hệ thống tự động tính phí phạt (Fine).
Yêu cầu chức năng (Functional Requirements):
Đối với Reader:
Tìm kiếm sách theo tiêu đề, tác giả, chuyên mục.
Xem danh sách sách đang mượn và ngày đến hạn.
Nhận thông báo (Notification) khi sách sắp đến hạn trả.
Đối với Librarian:
Quản lý đầu sách (Thêm/Sửa/Xóa).
Xử lý quy trình Check-in/Check-out nhanh chóng.
Cập nhật tình trạng sách (Mới, Cũ, Hỏng, Mất).
Đối với Admin:
Quản lý danh mục (Category) và vị trí kho (Shelf location).
Cấu hình hệ thống (Ví dụ: Sinh viên được mượn tối đa 5 cuốn trong 14 ngày).
Thống kê các đầu sách được mượn nhiều nhất.

4. Các thực thể chính (Main Entities - MongoDB Schemas)
Vì bạn dùng NestJS + MongoDB (Mongoose), các thực thể sẽ được thiết kế theo dạng Document:
User: _id, email, password, role (Admin/Librarian/Reader), studentId, fineBalance (tiền phạt tích lũy).
Book: _id, title, author, ISBN, categoryId, description, totalCopies, availableCopies, location (Kệ A1, Tầng 2).
Loan (Mượn trả): _id, userId, bookId, borrowedDate, dueDate, returnedDate, status (Pending/Active/Returned/Overdue), librarianId (người duyệt).
Category: _id, name, description.
Fine (Phạt): _id, loanId, amount, reason, isPaid.

5. Gợi ý kỹ thuật để ôn tập NestJS hiệu quả
Để "nâng cấp" dự án này và ôn lại các kiến thức quan trọng của NestJS, bạn nên áp dụng:
Authentication & Authorization: Sử dụng Passport.js + JWT. Phân quyền chặt chẽ bằng Guards (Ví dụ: Chỉ Librarian mới có quyền cập nhật returnedDate).
Validation: Dùng class-validator và ValidationPipe để kiểm tra dữ liệu đầu vào (ví dụ: ISBN phải đúng định dạng).
Search & Filter: Triển khai tính năng tìm kiếm sách bằng Full-text search của MongoDB.
Task Scheduling: Dùng @nestjs/schedule để viết một "Cron job" chạy mỗi đêm, tự động quét các đơn mượn quá hạn và chuyển trạng thái sang Overdue + cộng tiền phạt.

