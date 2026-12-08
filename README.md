# Lê Thịnh & Ngọc Ánh

Thiệp cưới ngày 17/01/2027. Dựng từ mẫu Thiệp Hồng Zenlove theo yêu cầu của Huy, dùng ảnh của cặp đôi.

Website: https://thinhanhwedding.khunglongcon.com/

Lễ thành hôn 08:00 tại tư gia nhà gái. Tiệc cưới 10:30 tại CTM Palace, tầng 4, 131 Nguyễn Phong Sắc, Cầu Giấy, Hà Nội.

HTML tĩnh, không cần build. Cloudflare Pages phục vụ thư mục gốc từ nhánh main. Firebase RSVP dùng collection riêng `rsvp_thinhanh`. Trang quản trị ở `/#admin`. Dữ liệu khách mời yêu cầu tài khoản Google quản lý được cấp quyền bằng Firestore Rules; mật khẩu giao diện không thay thế xác thực dữ liệu.

Album gồm 22 ảnh, hỗ trợ nút chuyển, vuốt ngang và xem ảnh lớn. Tên khách tùy chỉnh bằng tham số `?guest=`. Nhạc nền Take Me to Your Heart theo mẫu Zenlove. Lời dẫn là nội dung biên tập, không phải các mốc chuyện tình do khách cung cấp.

Hiệu ứng đối chiếu trực tiếp với https://zenlove.me/iframes/thiep-hong-2 ngày 08/12/2026. `motion.js` lưu số lớp nguồn cho từng thành phần. Đã so 52 lớp hiện có với loại hiệu ứng, thời lượng và độ trễ nguồn, không lệch. Bốn bộ keyframe (zoomIn, fadeInUp, fadeInLeft, fadeInRight) khớp CSS gốc; easing `ease`, thời lượng 1.5 giây, IntersectionObserver threshold 0.1 và bottom margin -50px. Không lặp lại hiệu ứng khi cuộn.

Cổng gốc split-envelope burgundy có nắp trượt -80% chiều cao, thân +55%, thời gian 2000ms và cubic-bezier(.65,0,.35,1). Dấu sáp phóng từ 1 lên 1.05 theo chu kỳ 670ms. Slideshow trong phong bì đổi sau mỗi 4000ms, chuyển trong 2000ms với cùng keyframe và cubic-bezier(.8,0,.2,1). Đã bỏ các hiệu ứng tự thêm trước đó.
