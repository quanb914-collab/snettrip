/* SnetTrip Client Configuration (không dùng PHP/MySQL) */
const SNETTRIP_CONFIG = {
  brand: {
    name: "SnetTrip",
    tagline: "Đặt tour, khách sạn và kỳ nghỉ trong một nơi.",
    hotline: "1900 6868",
    email: "hotro@snettrip.example",
    address: "25 Bạch Đằng, Hải Châu, Đà Nẵng",
    workingHours: "Thứ 2 đến Chủ nhật, 8:00–21:00",
    copyright: "© 2026 SnetTrip. Giao diện mẫu Kenhweb Snettech, dữ liệu minh họa."
  },

  storageKeys: {
    bookings: "snettrip_bookings",
    inquiries: "snettrip_inquiries",
    filters: "snettrip_filters"
  },

  bookingCodes: {
    tourPrefix: "ST-T",
    hotelPrefix: "ST-H"
  },

  currency: {
    locale: "vi-VN",
    symbol: "đ"
  },

  filters: {
    regions: ["mien-bac", "mien-trung", "mien-nam", "nuoc-ngoai"],
    tourCategories: ["trong-nuoc", "quoc-te", "nghi-duong", "kham-pha", "gia-dinh"],
    propertyTypes: ["khach-san", "resort", "homestay"],
    amenities: ["ho-boi", "wifi", "spa", "nha-hang", "bai-do-xe", "gym"],
    priceRange: { min: 500000, max: 15000000, step: 250000 }
  },

  validation: {
    phoneRegex: /^(0|\+84)(3|5|7|8|9)\d{8}$/,
    emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    messages: {
      required: "Vui lòng nhập đầy đủ thông tin bắt buộc.",
      email: "Nhập email đầy đủ, ví dụ ten@example.com",
      phone: "Nhập số điện thoại để nhận xác nhận",
      datePast: "Ngày khởi hành/nhận phòng không được là ngày trong quá khứ.",
      dateRange: "Ngày trả phòng phải sau ngày nhận phòng."
    }
  }
};

window.SNETTRIP_CONFIG = SNETTRIP_CONFIG;