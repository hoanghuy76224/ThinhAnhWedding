# Lê Thịnh & Ngọc Ánh

Thiệp cưới ngày 17/01/2027. Dựng từ mẫu Thiệp Hồng Zenlove theo yêu cầu của Huy, dùng ảnh của cặp đôi.

Website: https://thinhanhwedding.khunglongcon.com/

Lễ thành hôn 08:00 tại tư gia nhà gái. Tiệc cưới 10:30 tại CTM Palace, tầng 4, 131 Nguyễn Phong Sắc, Cầu Giấy, Hà Nội.

HTML tĩnh, không cần build. Cloudflare Pages phục vụ thư mục gốc từ nhánh main. Firebase RSVP dùng collection riêng `rsvp_thinhanh`. Trang quản trị ở `/#admin`. Dữ liệu khách mời yêu cầu tài khoản Google quản lý được cấp quyền bằng Firestore Rules; mật khẩu giao diện không thay thế xác thực dữ liệu.

Album gồm 22 ảnh, hỗ trợ nút lật, vuốt ngang và xem ảnh lớn. Tên khách tùy chỉnh bằng tham số `?guest=`. Nhạc nền Take Me to Your Heart theo mẫu Zenlove. Lời dẫn là nội dung biên tập, không phải các mốc chuyện tình do khách cung cấp.
