// Chi tiết dự án hiển thị trong hộp thoại (đủ 5 mục theo yêu cầu đề tài)
const projectDetails = {
  portfolio: {
    title: "Website Portfolio cá nhân",
    content: `
      <p><strong>Bài toán cần giải quyết:</strong> Xây dựng một trang portfolio cá nhân rõ ràng, hiện đại để giới thiệu bản thân, kỹ năng, học vấn, hoạt động và các dự án đã làm khi ứng tuyển thực tập.</p>
      <p><strong>Các chức năng chính:</strong> Điều hướng cuộn mượt theo khu vực, menu thu gọn trên màn hình nhỏ, lọc dự án theo nhóm, hộp thoại xem chi tiết dự án, chuyển giao diện sáng/tối lưu qua <code>localStorage</code> và biểu mẫu liên hệ kiểm tra dữ liệu bằng JavaScript thuần.</p>
      <p><strong>Đóng góp cá nhân:</strong> Tự thực hiện toàn bộ cấu trúc HTML5, thiết kế giao diện CSS3 (Flexbox, Grid, responsive) và viết các hàm xử lý tương tác JavaScript.</p>
      <p><strong>Khó khăn và cách xử lý:</strong> Căn chỉnh thẻ và khoảng cách trên màn hình hẹp (như 390px) để không bị tràn ngang hoặc che tiêu đề khi cuộn; khắc phục bằng <code>scroll-padding-top</code>, grid linh hoạt và kiểm tra trực tiếp trên nhiều kích thước khung nhìn.</p>
      <p><strong>Kết quả hoặc bài học rút ra:</strong> Nắm vững cách tổ chức mã nguồn thuần không dùng thư viện ngoài, quản lý trạng thái giao diện và kiểm soát chất lượng responsive.</p>
    `
  },
  library: {
    title: "Chương trình quản lý thư viện",
    content: `
      <p><strong>Bài toán cần giải quyết:</strong> Bài tập học phần quản lý thông tin tài liệu (sách, tạp chí) và người dùng trong thư viện theo tư duy lập trình hướng đối tượng.</p>
      <p><strong>Các chức năng chính:</strong> Tạo và quản lý các đối tượng tài liệu, người dùng; thực hiện các thao tác thêm, hiển thị, tìm kiếm và xử lý thông tin theo yêu cầu bài tập học phần.</p>
      <p><strong>Đóng góp cá nhân:</strong> Thiết kế cấu trúc các lớp đối tượng, vận dụng tính kế thừa, lớp trừu tượng và tổ chức danh sách đối tượng trong Java.</p>
      <p><strong>Khó khăn và cách xử lý:</strong> Phân chia trách nhiệm giữa các lớp sao cho tránh lặp code và xử lý đúng kiểu dữ liệu khi thao tác danh sách; giải quyết bằng cách tách lớp cơ sở chung và kiểm thử từng chức năng trên IntelliJ IDEA.</p>
      <p><strong>Kết quả hoặc bài học rút ra:</strong> Củng cố tư duy OOP, hiểu rõ hơn cách mô hình hóa bài toán thực tế thành các lớp và phương thức rõ ràng.</p>
    `
  },
  webui: {
    title: "Giao diện trang giới thiệu & trưng bày thông tin",
    content: `
      <p><strong>Bài toán cần giải quyết:</strong> Rèn luyện kỹ năng dựng giao diện web có cấu trúc rõ ràng, phân cấp thông tin mạch lạc và hiển thị hài hòa trên cả máy tính và điện thoại.</p>
      <p><strong>Các chức năng chính:</strong> Thanh điều hướng đầu trang, khu vực giới thiệu nổi bật, hệ thống thẻ thông tin, danh sách dự án và khu vực liên hệ.</p>
      <p><strong>Đóng góp cá nhân:</strong> Tự xây dựng bố cục bằng Flexbox và CSS Grid, thiết lập bảng màu, kiểu chữ và trạng thái <code>hover</code> / <code>focus-visible</code> cho các nút và liên kết.</p>
      <p><strong>Khó khăn và cách xử lý:</strong> Giữ sự đồng đều chiều cao thẻ và khoảng cách giữa các khối khi nội dung dài ngắn khác nhau; xử lý bằng <code>display: flex</code> theo chiều dọc và <code>margin-top: auto</code> cho phần chân thẻ.</p>
      <p><strong>Kết quả hoặc bài học rút ra:</strong> Nâng cao khả năng quan sát chi tiết giao diện, sử dụng biến CSS (<code>:root</code>) để đồng bộ màu sắc và chuyển đổi giao diện thuận tiện.</p>
    `
  }
};

// 1. Menu thu gọn trên điện thoại
function setupMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (!menuToggle || !mainNav) return;

  menuToggle.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
  });

  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Mở menu");
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Mở menu");
    }
  });
}

// 2. Lọc dự án theo nhóm
function setupProjectFilter() {
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach(function (item) {
        item.classList.remove("active");
      });
      button.classList.add("active");

      projectCards.forEach(function (card) {
        const categories = (card.dataset.category || "").split(/\s+/);
        const isMatch = selectedCategory === "all" || categories.includes(selectedCategory);
        card.classList.toggle("is-hidden", !isMatch);
      });
    });
  });
}

// 3. Mở và đóng hộp thoại chi tiết dự án
function setupProjectDialog() {
  const dialog = document.getElementById("projectDialog");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogContent = document.getElementById("dialogContent");
  const closeButton = document.getElementById("dialogClose");
  const detailButtons = document.querySelectorAll(".detail-button");
  if (!dialog || !dialogTitle || !dialogContent || !closeButton) return;

  detailButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const projectKey = button.dataset.project;
      const project = projectDetails[projectKey];
      if (!project) return;

      dialogTitle.textContent = project.title;
      dialogContent.innerHTML = project.content;
      dialog.showModal();
    });
  });

  closeButton.addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

// 4. Kiểm tra biểu mẫu liên hệ
function setupContactForm() {
  const form = document.getElementById("contactForm");
  const result = document.getElementById("formResult");
  if (!form || !result) return;

  const fields = {
    fullName: document.getElementById("fullName"),
    email: document.getElementById("email"),
    subject: document.getElementById("subject"),
    message: document.getElementById("message")
  };

  const errorElements = {
    fullName: document.getElementById("fullNameError"),
    email: document.getElementById("emailError"),
    subject: document.getElementById("subjectError"),
    message: document.getElementById("messageError")
  };

  function showError(fieldName, message) {
    errorElements[fieldName].textContent = message;
    fields[fieldName].classList.toggle("invalid", message !== "");
    fields[fieldName].setAttribute("aria-invalid", String(message !== ""));
  }

  function validateForm() {
    let isValid = true;
    const values = {};

    Object.keys(fields).forEach(function (key) {
      values[key] = fields[key].value.trim();
      showError(key, "");
    });

    if (values.fullName.length === 0) {
      showError("fullName", "Vui lòng nhập họ tên (không chỉ chứa khoảng trắng).");
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (values.email.length === 0) {
      showError("email", "Vui lòng nhập địa chỉ email.");
      isValid = false;
    } else if (!emailPattern.test(values.email)) {
      showError("email", "Vui lòng nhập email đúng định dạng (ví dụ: ten@domain.com).");
      isValid = false;
    }

    if (values.subject.length < 5) {
      showError("subject", "Chủ đề phải có ít nhất 5 ký tự.");
      isValid = false;
    }

    if (values.message.length < 20) {
      showError("message", "Nội dung phải có ít nhất 20 ký tự.");
      isValid = false;
    }

    return isValid;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    result.textContent = "";
    result.className = "form-result";

    if (validateForm()) {
      result.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
      result.classList.add("success");
      form.reset();

      Object.keys(fields).forEach(function (key) {
        showError(key, "");
      });
    } else {
      result.textContent = "Vui lòng kiểm tra lại các trường thông tin chưa hợp lệ.";
      result.classList.add("fail");
    }
  });

  Object.keys(fields).forEach(function (key) {
    fields[key].addEventListener("input", function () {
      if (fields[key].value.trim() !== "") {
        showError(key, "");
      }
    });
  });
}

// 5. Chuyển giao diện sáng/tối và lưu lựa chọn bằng localStorage
function setupThemeToggle() {
  const themeToggle = document.getElementById("themeToggle");
  if (!themeToggle) return;

  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☀";
  } else {
    themeToggle.textContent = "☾";
  }

  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    themeToggle.textContent = isLight ? "☀" : "☾";
  });
}

// 6. Nút về đầu trang và năm hiện tại
function setupBackToTop() {
  const backToTop = document.getElementById("backToTop");
  const yearEl = document.getElementById("currentYear");

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

// 7. Cập nhật trạng thái mục menu theo vị trí cuộn
function setupActiveNav() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav a");
  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach(function (section) {
    observer.observe(section);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  setupMobileMenu();
  setupProjectFilter();
  setupProjectDialog();
  setupContactForm();
  setupThemeToggle();
  setupBackToTop();
  setupActiveNav();
});