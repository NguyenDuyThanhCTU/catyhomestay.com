"use client";
import Script from "next/script";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

// Cập nhật danh sách ngôn ngữ: Anh, Pháp, Đức, Nga (kèm Tiếng Việt làm mặc định)
const LANGUAGES = [
  { code: "vi", label: "Tiếng Việt", flag: "https://flagcdn.com/w40/vn.png" },
  { code: "en", label: "English", flag: "https://flagcdn.com/w40/gb.png" },
  { code: "fr", label: "Français", flag: "https://flagcdn.com/w40/fr.png" },
  { code: "de", label: "Deutsch", flag: "https://flagcdn.com/w40/de.png" },
  { code: "ru", label: "Русский", flag: "https://flagcdn.com/w40/ru.png" },
];

const GoogleTranslate = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("vi");

  // Hàm khởi tạo Google Translate
  useEffect(() => {
    // Định nghĩa hàm init toàn cục
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "vi",
          // Cập nhật danh sách mã ngôn ngữ ở đây cho khớp với mảng LANGUAGES
          includedLanguages: "vi,en,fr,de,ru",
          autoDisplay: false,
        },
        "google_translate_element",
      );
    };

    // Kiểm tra cookie để set lại cờ hiện tại khi reload trang
    const cookies = document.cookie.split(";");
    const langCookie = cookies.find((c) => c.trim().startsWith("googtrans="));
    if (langCookie) {
      // Cookie format: googtrans=/vi/en
      const langCode = langCookie.split("/")[2];
      if (langCode) setCurrentLang(langCode);
    }
  }, []);

  // Hàm đổi ngôn ngữ
  const handleChangeLanguage = (langCode: string) => {
    // 1. Lưu state UI
    setCurrentLang(langCode);
    setIsOpen(false);

    // 2. Tìm thẻ select ẩn của Google và kích hoạt event change
    const selectElement = document.querySelector(
      ".goog-te-combo",
    ) as HTMLSelectElement;

    if (selectElement) {
      selectElement.value = langCode;
      selectElement.dispatchEvent(new Event("change"));
    }
  };

  // Tìm object ngôn ngữ hiện tại để hiển thị
  const selectedLang =
    LANGUAGES.find((lang) => lang.code === currentLang) || LANGUAGES[0];

  return (
    <div className="relative z-50">
      {/* Widget Google ẩn - BẮT BUỘC PHẢI CÓ để script hoạt động */}
      <div id="google_translate_element" className="hidden"></div>

      {/* Script Google */}
      <Script
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="afterInteractive"
      />

      {/* UI Custom Dropdown */}
      <div className="relative">
        {/* Nút hiển thị ngôn ngữ hiện tại */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-3 py-1.5 shadow-sm hover:bg-gray-50 transition-all"
        >
          <div className="relative w-6 h-4 overflow-hidden rounded-sm border border-gray-100">
            <Image
              src={selectedLang.flag}
              alt={selectedLang.label}
              fill
              className="object-cover"
            />
          </div>
          <span className="text-sm font-medium text-gray-700 hidden sm:block">
            {selectedLang.label}
          </span>
          <ChevronDown size={14} className="text-gray-500" />
        </button>

        {/* Dropdown danh sách */}
        {isOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 animate-in fade-in zoom-in duration-200">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleChangeLanguage(lang.code)}
                className={`w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                  currentLang === lang.code
                    ? "text-blue-600 bg-blue-50 font-medium"
                    : "text-gray-700"
                }`}
              >
                <div className="relative w-6 h-4 overflow-hidden rounded-sm border border-gray-200 shadow-sm">
                  <Image
                    src={lang.flag}
                    alt={lang.label}
                    fill
                    className="object-cover"
                  />
                </div>
                {lang.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GoogleTranslate;

// Khai báo types để TypeScript không báo lỗi window
declare global {
  interface Window {
    google: any;
    googleTranslateElementInit: any;
  }
}
