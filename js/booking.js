/* SnetTrip Booking, Validation & LocalStorage Module */
(function () {
  const BOOKINGS_KEY = "snettrip_bookings";
  const INQUIRIES_KEY = "snettrip_inquiries";

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_REGEX = /^(0|\+84)(3|5|7|8|9)\d{8}$/;

  const formatVND = (amount) =>
    Number(amount || 0).toLocaleString("vi-VN") + "đ";

  const readStorage = (key) => {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const writeStorage = (key, data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      // Bỏ qua nếu trình duyệt chặn storage
    }
  };

  const generateCode = (type) => {
    const prefix = type === "hotel" ? "ST-H" : "ST-T";
    const now = new Date();
    const stamp = [
      String(now.getDate()).padStart(2, "0"),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getHours()).padStart(2, "0"),
      String(now.getMinutes()).padStart(2, "0")
    ].join("");
    const suffix = String(Math.floor(10 + Math.random() * 89));
    return `${prefix}${stamp}${suffix}`;
  };

  const parseDateOnly = (str) => {
    if (!str) return null;
    const [y, m, d] = str.split("-").map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  };

  const todayDateOnly = () => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  };

  const calcNights = (checkInStr, checkOutStr) => {
    const dIn = parseDateOnly(checkInStr);
    const dOut = parseDateOnly(checkOutStr);
    if (!dIn || !dOut) return 1;
    const diff = Math.round((dOut - dIn) / 86400000);
    return diff > 0 ? diff : 0;
  };

  function setFieldError(input, message) {
    const group = input.closest(".field-group") || input.parentElement;
    if (!group) return;
    let errEl = group.querySelector(".field-error");

    if (message) {
      input.classList.add("is-invalid");
      if (!errEl) {
        errEl = document.createElement("div");
        errEl.className = "field-error";
        group.appendChild(errEl);
      }
      errEl.textContent = message;
    } else {
      input.classList.remove("is-invalid");
      if (errEl) errEl.remove();
    }
  }

  function validateBookingForm(form, bookingType) {
    let valid = true;

    const nameInput = form.querySelector('[name="customer_name"]');
    const emailInput = form.querySelector('[name="customer_email"]');
    const phoneInput = form.querySelector('[name="customer_phone"]');
    const checkInInput = form.querySelector('[name="check_in_date"]');
    const checkOutInput = form.querySelector('[name="check_out_date"]');

    if (nameInput) {
      const ok = nameInput.value.trim().length >= 2;
      setFieldError(nameInput, ok ? "" : "Vui lòng nhập họ và tên.");
      if (!ok) valid = false;
    }

    if (emailInput) {
      const val = emailInput.value.trim();
      const ok = EMAIL_REGEX.test(val);
      setFieldError(
        emailInput,
        ok ? "" : "Nhập email đầy đủ, ví dụ ten@example.com"
      );
      if (!ok) valid = false;
    }

    if (phoneInput) {
      const cleanPhone = phoneInput.value.replace(/[\s.-]/g, "");
      const ok = PHONE_REGEX.test(cleanPhone);
      setFieldError(
        phoneInput,
        ok ? "" : "Nhập số điện thoại để nhận xác nhận"
      );
      if (!ok) valid = false;
    }

    if (checkInInput) {
      const dIn = parseDateOnly(checkInInput.value);
      const today = todayDateOnly();
      if (!dIn) {
        setFieldError(checkInInput, "Vui lòng chọn ngày khởi hành/nhận phòng.");
        valid = false;
      } else if (dIn < today) {
        setFieldError(
          checkInInput,
          "Ngày không được là ngày trong quá khứ."
        );
        valid = false;
      } else {
        setFieldError(checkInInput, "");
      }
    }

    if (bookingType === "hotel" && checkOutInput && checkInInput) {
      const nights = calcNights(checkInInput.value, checkOutInput.value);
      if (nights <= 0) {
        setFieldError(
          checkOutInput,
          "Ngày trả phòng phải sau ngày nhận phòng."
        );
        valid = false;
      } else {
        setFieldError(checkOutInput, "");
      }
    }

    return valid;
  }

  function calculateTotal(form, bookingType) {
    const adults = Math.max(1, Number(form.querySelector('[name="adults"]')?.value || 1));
    const children = Math.max(0, Number(form.querySelector('[name="children"]')?.value || 0));

    if (bookingType === "hotel") {
      const roomSelect = form.querySelector('[name="room_type"]');
      const selectedOption = roomSelect?.selectedOptions?.[0];
      const pricePerNight = Number(
        selectedOption?.dataset.price || form.dataset.pricePerNight || 0
      );
      const roomsCount = Math.max(
        1,
        Number(form.querySelector('[name="rooms_count"]')?.value || 1)
      );
      const checkIn = form.querySelector('[name="check_in_date"]')?.value;
      const checkOut = form.querySelector('[name="check_out_date"]')?.value;
      const nights = Math.max(1, calcNights(checkIn, checkOut));
      return {
        nights,
        roomsCount,
        total: pricePerNight * nights * roomsCount,
        itemTitle: selectedOption?.textContent?.trim() || form.dataset.itemTitle || "Phòng nghỉ"
      };
    }

    const adultPrice = Number(form.dataset.priceAdult || 0);
    const childPrice = Number(form.dataset.priceChild || Math.round(adultPrice * 0.7));
    return {
      adults,
      children,
      total: adults * adultPrice + children * childPrice,
      itemTitle: form.dataset.itemTitle || "Tour du lịch"
    };
  }

  function bindBookingForms() {
    document.querySelectorAll("[data-booking-form]").forEach((form) => {
      const bookingType = form.dataset.bookingType || "tour";
      const totalEl = form.querySelector("[data-booking-total]");
      const nightsEl = form.querySelector("[data-booking-nights]");
      const resultBox =
        form.querySelector("[data-booking-result]") ||
        document.querySelector(`[data-booking-result-for="${form.id}"]`);

      const updateSummary = () => {
        const summary = calculateTotal(form, bookingType);
        if (totalEl) totalEl.textContent = formatVND(summary.total);
        if (nightsEl && typeof summary.nights === "number") {
          nightsEl.textContent = String(summary.nights);
        }
      };

      form.addEventListener("input", updateSummary);
      form.addEventListener("change", updateSummary);
      updateSummary();

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!validateBookingForm(form, bookingType)) {
          if (resultBox) {
            resultBox.hidden = false;
            resultBox.className = "status-card status-error";
            resultBox.innerHTML =
              "<strong>Thông tin chưa hợp lệ.</strong> Vui lòng kiểm tra lại các trường báo đỏ.";
          }
          return;
        }

        const summary = calculateTotal(form, bookingType);
        const record = {
          booking_code: generateCode(bookingType),
          booking_type: bookingType,
          item_title: summary.itemTitle,
          customer_name: form.querySelector('[name="customer_name"]')?.value.trim() || "",
          customer_email: form.querySelector('[name="customer_email"]')?.value.trim() || "",
          customer_phone: form.querySelector('[name="customer_phone"]')?.value.trim() || "",
          check_in_date: form.querySelector('[name="check_in_date"]')?.value || "",
          check_out_date: form.querySelector('[name="check_out_date"]')?.value || "",
          adults: Number(form.querySelector('[name="adults"]')?.value || 1),
          children: Number(form.querySelector('[name="children"]')?.value || 0),
          special_request: form.querySelector('[name="special_request"]')?.value.trim() || "",
          total_amount: summary.total,
          status: "confirmed",
          created_at: new Date().toISOString()
        };

        const bookings = readStorage(BOOKINGS_KEY);
        bookings.unshift(record);
        writeStorage(BOOKINGS_KEY, bookings);

        if (resultBox) {
          const label = bookingType === "hotel" ? "Đặt phòng thành công" : "Đặt tour thành công";
          resultBox.hidden = false;
          resultBox.className = "status-card status-success";
          resultBox.innerHTML = `
            <div><strong>✓ ${label}</strong></div>
            <div>Mã đặt chỗ: <span class="booking-code">${record.booking_code}</span></div>
            <div>${record.item_title} · ${record.check_in_date || "Chưa chọn ngày"}</div>
            <div>Tổng tiền: <strong>${formatVND(record.total_amount)}</strong></div>
          `;
        }

        renderBookingsList();
      });
    });
  }

  function bindInquiryForms() {
    document.querySelectorAll("[data-inquiry-form]").forEach((form) => {
      const formType = form.dataset.inquiryType || "contact";
      const feedbackEl = form.querySelector("[data-inquiry-feedback]");

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('[name="email"]');
        const nameInput = form.querySelector('[name="full_name"]');
        const phoneInput = form.querySelector('[name="phone"]');

        let ok = true;
        if (nameInput && formType === "contact" && nameInput.value.trim().length < 2) {
          setFieldError(nameInput, "Vui lòng nhập họ và tên.");
          ok = false;
        } else if (nameInput) {
          setFieldError(nameInput, "");
        }

        if (emailInput) {
          const emailOk = EMAIL_REGEX.test(emailInput.value.trim());
          setFieldError(
            emailInput,
            emailOk ? "" : "Nhập email đầy đủ, ví dụ ten@example.com"
          );
          if (!emailOk) ok = false;
        }

        if (phoneInput && phoneInput.value.trim()) {
          const phoneOk = PHONE_REGEX.test(phoneInput.value.replace(/[\s.-]/g, ""));
          setFieldError(
            phoneInput,
            phoneOk ? "" : "Nhập số điện thoại để nhận xác nhận"
          );
          if (!phoneOk) ok = false;
        } else if (phoneInput) {
          setFieldError(phoneInput, "");
        }

        if (!ok) return;

        const inquiries = readStorage(INQUIRIES_KEY);
        inquiries.unshift({
          inquiry_type: formType,
          full_name: nameInput?.value.trim() || "",
          email: emailInput?.value.trim() || "",
          phone: phoneInput?.value.trim() || "",
          topic: form.querySelector('[name="topic"]')?.value || "",
          message: form.querySelector('[name="message"]')?.value.trim() || "",
          created_at: new Date().toISOString()
        });
        writeStorage(INQUIRIES_KEY, inquiries);

        if (feedbackEl) {
          feedbackEl.hidden = false;
          feedbackEl.className = "status-card status-success";
          feedbackEl.textContent =
            formType === "newsletter"
              ? "Đã đăng ký nhận ưu đãi thành công."
              : "Đã gửi lời nhắn thành công. SnetTrip sẽ phản hồi sớm nhất.";
        }
        form.reset();
      });
    });
  }

  function renderBookingsList() {
    const container = document.querySelector("[data-bookings-list]");
    if (!container) return;

    const bookings = readStorage(BOOKINGS_KEY);
    if (bookings.length === 0) {
      container.innerHTML =
        '<div class="status-card">Chưa có đơn đặt chỗ nào được lưu trên trình duyệt này.</div>';
      return;
    }

    container.innerHTML = bookings
      .map(
        (b) => `
        <article class="status-card">
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <strong>${b.item_title}</strong>
            <span class="booking-code">${b.booking_code}</span>
          </div>
          <div class="card-meta">
            ${b.customer_name} · ${b.customer_phone} · Khởi hành/Nhận: ${b.check_in_date || "-"}
          </div>
          <div style="margin-top:6px;font-weight:700;color:var(--color-accent);">
            ${formatVND(b.total_amount)}
          </div>
        </article>
      `
      )
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindBookingForms();
    bindInquiryForms();
    renderBookingsList();
  });
})();