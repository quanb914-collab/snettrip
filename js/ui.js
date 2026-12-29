const SNETTRIP_TOURS_DATA = {
  "da-nang": {
    title: "Đà Nẵng – Hội An – Bà Nà",
    meta: "Đà Nẵng · 4 ngày 3 đêm · Máy bay · ★ 4.9 (128 đánh giá)",
    priceAdult: 4590000,
    priceChild: 3200000,
    images: ["tour-danang.jpg", "tour-danang-2.jpg", "tour-danang-3.jpg", "tour-danang-4.jpg"],
    overview: "Bốn ngày vừa nghỉ biển vừa khám phá di sản, phù hợp gia đình và nhóm bạn. Khởi hành từ Hà Nội bằng máy bay, bao gồm khách sạn 4 sao gần biển và hướng dẫn viên suốt tuyến."
  },
  "phu-quoc": {
    title: "Phú Quốc: Đảo ngọc nghỉ dưỡng",
    meta: "Phú Quốc · 3 ngày 2 đêm · Máy bay · ★ 4.8 (96 đánh giá)",
    priceAdult: 5290000,
    priceChild: 3700000,
    images: ["tour-phuquoc.jpg", "hotel-ngoctrai.jpg", "dest-phuquoc.jpg", "news-2.jpg"],
    overview: "Kỳ nghỉ biển lặng 3N2Đ tại Phú Quốc, kết hợp cano 3 đảo, lặn ngắm san hô và nghỉ dưỡng sát biển."
  },
  "ha-long": {
    title: "Du thuyền vịnh Hạ Long",
    meta: "Hạ Long · 2 ngày 1 đêm · Ô tô · ★ 4.8 (84 đánh giá)",
    priceAdult: 2850000,
    priceChild: 2000000,
    images: ["tour-halong.jpg", "dest-halong.jpg", "hotel-halongpearl.jpg", "activity-1.jpg"],
    overview: "Trải nghiệm ngủ đêm trên du thuyền giữa vịnh đá vôi, chèo kayak và thăm hang động nổi bật."
  },
  "da-lat": {
    title: "Đà Lạt săn mây, đồi chè",
    meta: "Đà Lạt · 3 ngày 2 đêm · Ô tô · ★ 4.7 (72 đánh giá)",
    priceAdult: 3190000,
    priceChild: 2250000,
    images: ["tour-dalat.jpg", "dest-dalat.jpg", "hotel-doithong.jpg", "news-1.jpg"],
    overview: "Chuyến đi thư giãn giữa rừng thông, đồi chè Cầu Đất và không khí se lạnh cao nguyên."
  },
  "nha-trang": {
    title: "Nha Trang biển xanh",
    meta: "Nha Trang · 3 ngày 2 đêm · Tàu hỏa · ★ 4.6 (65 đánh giá)",
    priceAdult: 3450000,
    priceChild: 2400000,
    images: ["tour-nhatrang.jpg", "dest-nhatrang.jpg", "hotel-bienlam.jpg", "activity-2.jpg"],
    overview: "Nghỉ dưỡng ven vịnh Nha Trang, tắm bùn khoáng và tham quan các đảo lân cận."
  },
  "bangkok": {
    title: "Bangkok – Pattaya",
    meta: "Thái Lan · 5 ngày 4 đêm · Máy bay · ★ 4.7 (58 đánh giá)",
    priceAdult: 7990000,
    priceChild: 6200000,
    images: ["tour-bangkok.jpg", "activity-3.jpg", "activity-4.jpg", "news-3.jpg"],
    overview: "Hành trình quốc tế khám phá đền chùa, ẩm thực đường phố Bangkok và biển Pattaya."
  },
  "hue": {
    title: "Huế – Cố đô di sản",
    meta: "Huế · 2 ngày 1 đêm · Tàu hỏa · ★ 4.7 (51 đánh giá)",
    priceAdult: 1890000,
    priceChild: 1350000,
    images: ["tour-hue.jpg", "news-3.jpg", "dest-danang.jpg", "activity-5.jpg"],
    overview: "Tham quan quần thể di tích cố đô, nghe ca Huế trên sông Hương và thưởng thức ẩm thực cung đình."
  },
  "sapa": {
    title: "Sa Pa – Fansipan",
    meta: "Lào Cai · 3 ngày 2 đêm · Ô tô · ★ 4.8 (79 đánh giá)",
    priceAdult: 3290000,
    priceChild: 2350000,
    images: ["tour-sapa.jpg", "news-1.jpg", "activity-6.jpg", "dest-dalat.jpg"],
    overview: "Săn mây Fansipan, dạo bản Cát Cát và ngắm ruộng bậc thang vùng cao Tây Bắc."
  },
  "sg-my": {
    title: "Singapore – Malaysia",
    meta: "Quốc tế · 6 ngày 5 đêm · Máy bay · ★ 4.6 (44 đánh giá)",
    priceAdult: 11900000,
    priceChild: 9500000,
    images: ["tour-sgmy.jpg", "tour-bangkok.jpg", "activity-4.jpg", "news-3.jpg"],
    overview: "Liên tuyến 2 nước hiện đại, kết hợp tham quan biểu tượng đô thị, mua sắm và ẩm thực."
  }
};

const SNETTRIP_HOTELS_DATA = {
  "son-tra": {
    name: "Sơn Trà Bay Resort",
    stars: "★★★★★",
    desc: "Resort bên bãi biển riêng, cách trung tâm Đà Nẵng 20 phút. Tiện nghi: hồ bơi vô cực, Wi-Fi, spa, nhà hàng, bãi đỗ xe, phòng gym.",
    images: ["hotel-sontra.jpg", "hotel-sontra-2.jpg", "hotel-sontra-3.jpg", "hotel-sontra-4.jpg"],
    rooms: [
      { name: "Deluxe hướng biển", meta: "2 người lớn, 1 trẻ em · 45m² · 1 giường lớn, ban công", price: 2450000 },
      { name: "Suite gia đình", meta: "4 người lớn, 2 trẻ em · 82m² · 2 giường lớn", price: 3900000 },
      { name: "Villa hồ bơi riêng", meta: "6 người lớn, 2 trẻ em · 160m² · 3 phòng ngủ", price: 7800000 }
    ]
  },
  "ngoc-trai": {
    name: "Ngọc Trai Phú Quốc",
    stars: "★★★★★",
    desc: "Khu nghỉ dưỡng sát bãi biển Dương Đông, phù hợp gia đình và cặp đôi. Tiện nghi: hồ bơi, Wi-Fi, spa, nhà hàng, bãi đỗ xe.",
    images: ["hotel-ngoctrai.jpg", "tour-phuquoc.jpg", "hotel-sontra-2.jpg", "hotel-sontra-3.jpg"],
    rooms: [
      { name: "Superior hướng vườn", meta: "2 người lớn · 42m² · Ban công nhìn vườn", price: 2900000 },
      { name: "Deluxe hướng biển", meta: "2 người lớn, 1 trẻ em · 55m² · View biển", price: 3600000 },
      { name: "Villa hồ bơi", meta: "4 người lớn · 115m² · Hồ bơi riêng", price: 6200000 }
    ]
  },
  "doi-thong": {
    name: "Đồi Thông Đà Lạt",
    stars: "★★★★",
    desc: "Lưu trú yên tĩnh giữa rừng thông, cách trung tâm Đà Lạt 10 phút. Tiện nghi: Wi-Fi, nhà hàng, bãi đỗ xe.",
    images: ["hotel-doithong.jpg", "tour-dalat.jpg", "hotel-sontra-2.jpg", "hotel-sontra-4.jpg"],
    rooms: [
      { name: "Phòng tiêu chuẩn", meta: "2 người lớn · 30m² · Cửa sổ hướng thông", price: 1150000 },
      { name: "Phòng gia đình", meta: "4 người lớn · 48m² · 2 giường lớn", price: 1850000 },
      { name: "Suite thông reo", meta: "4 người lớn · 68m² · Ban công rộng", price: 2600000 }
    ]
  },
  "bien-lam": {
    name: "Biển Lam Hotel",
    stars: "★★★★",
    desc: "Khách sạn gần trục Trần Phú, thuận tiện tắm biển và ăn uống. Tiện nghi: hồ bơi, Wi-Fi, nhà hàng, phòng gym.",
    images: ["hotel-bienlam.jpg", "tour-nhatrang.jpg", "hotel-sontra-2.jpg", "hotel-sontra-3.jpg"],
    rooms: [
      { name: "Deluxe phố biển", meta: "2 người lớn · 36m² · 1 giường lớn", price: 980000 },
      { name: "Premier hướng vịnh", meta: "2 người lớn, 1 trẻ em · 46m² · View biển", price: 1450000 },
      { name: "Family Suite", meta: "4 người lớn · 70m² · 2 phòng ngủ", price: 2150000 }
    ]
  },
  "pho-co": {
    name: "Phố Cổ Homestay",
    stars: "★★★",
    desc: "Không gian ấm cúng ngay khu Hoàn Kiếm, dễ đi bộ khám phá ẩm thực. Tiện nghi: Wi-Fi, nhà hàng.",
    images: ["hotel-phoco.jpg", "hotel-sontra-2.jpg", "hotel-sontra-3.jpg", "hotel-sontra-4.jpg"],
    rooms: [
      { name: "Phòng cổ điển", meta: "2 người lớn · 24m² · Cửa sổ phố", price: 620000 },
      { name: "Ban công Hoàn Kiếm", meta: "2 người lớn · 32m² · Ban công riêng", price: 890000 },
      { name: "Căn hộ gác xép", meta: "4 người lớn · 50m² · 2 giường", price: 1250000 }
    ]
  },
  "halong-pearl": {
    name: "Hạ Long Pearl",
    stars: "★★★★",
    desc: "Gần khu Bãi Cháy, thuận tiện ra bến tàu tham quan vịnh. Tiện nghi: hồ bơi, Wi-Fi, nhà hàng, bãi đỗ xe.",
    images: ["hotel-halongpearl.jpg", "tour-halong.jpg", "hotel-sontra-2.jpg", "hotel-sontra-4.jpg"],
    rooms: [
      { name: "Superior vịnh", meta: "2 người lớn · 35m² · Hướng vịnh", price: 1350000 },
      { name: "Deluxe ban công", meta: "2 người lớn, 1 trẻ em · 45m² · Ban công", price: 1850000 },
      { name: "Suite gia đình", meta: "4 người lớn · 74m² · 2 phòng ngủ", price: 2750000 }
    ]
  }
};

function formatVndHotel(num) {
  return Number(num || 0).toLocaleString("vi-VN") + "đ";
}

function initDynamicTourDetail() {
  const form = document.querySelector('[data-booking-type="tour"]');
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const id = (params.get("id") || "").trim().toLowerCase();
  const tour = SNETTRIP_TOURS_DATA[id];
  if (!tour) return;

  document.title = `${tour.title} – SnetTrip`;

  const h1 = document.querySelector(".page-hero h1");
  const heroMeta = document.querySelector(".page-hero p");
  if (h1) h1.textContent = tour.title;
  if (heroMeta) heroMeta.textContent = tour.meta;

  const galleryImgs = document.querySelectorAll(".grid-4 .card-thumb");
  galleryImgs.forEach((img, idx) => {
    if (tour.images[idx]) {
      img.src = `assets/img/${tour.images[idx]}`;
      img.alt = tour.title;
    }
  });

  const overviewP = document.querySelector("main .section:not(.page-hero) p");
  if (overviewP) overviewP.textContent = tour.overview;

  const aside = form.closest("aside");
  const priceDisplay = aside?.querySelector("span");
  if (priceDisplay) {
    priceDisplay.textContent = `${tour.priceAdult.toLocaleString("vi-VN")}đ`;
  }

  form.dataset.itemTitle = tour.title;
  form.dataset.priceAdult = String(tour.priceAdult);
  form.dataset.priceChild = String(tour.priceChild);
  form.dispatchEvent(new Event("input", { bubbles: true }));
}

function applyHotelDetail(hotelId) {
  const hotel = SNETTRIP_HOTELS_DATA[hotelId];
  if (!hotel) return;

  const titleEl = document.querySelector("[data-hotel-title]");
  const descEl = document.querySelector("[data-hotel-desc]");
  const galleryEl = document.querySelector("[data-hotel-gallery]");
  const roomsWrap = document.querySelector("[data-hotel-rooms]");
  const roomSelect = document.querySelector("#roomType");
  const form = document.querySelector('#dat-phong form[data-booking-form]');

  if (titleEl) titleEl.textContent = `${hotel.name} ${hotel.stars}`;
  if (descEl) descEl.textContent = hotel.desc;

  if (galleryEl) {
    galleryEl.querySelectorAll("img").forEach((img, idx) => {
      const file = hotel.images[idx] || hotel.images[0];
      if (file) {
        img.src = `assets/img/${file}`;
        img.alt = `${hotel.name} ${idx + 1}`;
      }
    });
  }

  if (roomsWrap && Array.isArray(hotel.rooms)) {
    roomsWrap.innerHTML = hotel.rooms
      .map(
        (r) => `
          <article class="status-card" style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0 0 4px;color:var(--color-navy);">${r.name}</h3>
              <div class="card-meta">${r.meta}</div>
              <div style="margin-top:6px;font-size:1.1rem;font-weight:700;color:var(--color-accent);">${formatVndHotel(r.price)}/đêm</div>
            </div>
            <button
              type="button"
              class="btn btn-primary btn-sm"
              data-select-room
              data-room-name="${r.name}"
              data-room-price="${r.price}"
            >
              Chọn phòng
            </button>
          </article>
        `
      )
      .join("");
  }

  if (roomSelect && Array.isArray(hotel.rooms) && hotel.rooms.length) {
    roomSelect.innerHTML = hotel.rooms
      .map(
        (r, i) =>
          `<option value="${r.name}" data-price="${r.price}" ${i === 0 ? "selected" : ""}>${r.name} (${formatVndHotel(r.price)}/đêm)</option>`
      )
      .join("");
    roomSelect.dispatchEvent(new Event("change", { bubbles: true }));
  }

  if (form && hotel.rooms?.[0]) {
    form.dataset.itemTitle = `${hotel.name} - ${hotel.rooms[0].name}`;
    form.dataset.pricePerNight = String(hotel.rooms[0].price);
    const totalEl = form.querySelector("[data-booking-total]");
    if (totalEl) totalEl.textContent = formatVndHotel(hotel.rooms[0].price);
  }
}

document.addEventListener("click", (e) => {
  const hotelBtn = e.target.closest("[data-hotel-select]");
  if (hotelBtn) {
    const id = (hotelBtn.getAttribute("data-hotel-select") || "").trim().toLowerCase();
    applyHotelDetail(id);
    return;
  }

  const roomBtn = e.target.closest("[data-select-room]");
  if (roomBtn) {
    const name = roomBtn.getAttribute("data-room-name") || "";
    const price = Number(roomBtn.getAttribute("data-room-price") || 0);
    const roomSelect = document.querySelector("#roomType");
    const form = document.querySelector('#dat-phong form[data-booking-form]');
    const hotelTitle = document.querySelector("[data-hotel-title]")?.textContent?.replace(/★+/g, "").trim() || "";

    if (roomSelect) {
      roomSelect.value = name;
      roomSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (form) {
      form.dataset.itemTitle = hotelTitle ? `${hotelTitle} - ${name}` : name;
      form.dataset.pricePerNight = String(price);
    }
    document.querySelector("#roomType")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

function initPageDetails() {
  initDynamicTourDetail();
  const params = new URLSearchParams(window.location.search);
  const hotelId = (params.get("hotel") || params.get("id") || "").trim().toLowerCase();
  if (hotelId && SNETTRIP_HOTELS_DATA[hotelId]) {
    applyHotelDetail(hotelId);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPageDetails);
} else {
  initPageDetails();
}
document.addEventListener("click", (e) => {
  const toggle = e.target.closest("[data-nav-toggle]");
  if (!toggle) return;
  const header = toggle.closest(".site-header");
  const menu = header?.querySelector("[data-nav-menu]");
  const nav = header?.querySelector("nav");
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  menu?.classList.toggle("is-open", !expanded);
  nav?.classList.toggle("is-open", !expanded);
});