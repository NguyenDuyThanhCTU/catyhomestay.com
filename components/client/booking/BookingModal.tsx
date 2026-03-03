"use client";
import { X, User, Phone, Mail, CheckCircle, Loader2 } from "lucide-react";
import { useEffect, useState, FormEvent } from "react";
import { format } from "date-fns";
import SmartDatePicker from "./SmartDatePicker"; // Import component lịch

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  roomName: string;
  Email: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  roomName,
  Email,
}: BookingModalProps) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // State cho ngày tháng (để dùng với SmartDatePicker)
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setStatus("idle");
      // Reset ngày khi mở lại modal
      setCheckIn(null);
      setCheckOut(null);
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate cơ bản: Phải chọn ngày mới cho gửi
    if (!checkIn || !checkOut) {
      alert("Vui lòng chọn ngày nhận và trả phòng");
      return;
    }

    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const payload = {
      ...data,
      "Tên Phòng": roomName,
      _subject: `🔔 Booking Mới: ${roomName}`,
      _template: "table",
      _captcha: "false",
    };

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${Email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        throw new Error("Có lỗi xảy ra khi gửi form.");
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("Không thể gửi yêu cầu. Vui lòng thử lại sau.");
      console.error(error);
    }
  };

  if (!isOpen) return null;
  console.log(roomName);
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200 min-h-[400px] flex flex-col">
        {/* Header */}
        <div className="bg-primary p-6 text-white flex justify-between items-start shrink-0">
          <div>
            <h3 className="text-xl font-serif font-bold">Đặt Phòng Ngay</h3>
            <p className="text-sm opacity-90 mt-1">
              Bạn đang đặt:{" "}
              <span className="font-bold text-yellow-200">{roomName}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 flex-grow flex flex-col justify-center">
          {status === "success" && (
            <div className="text-center py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-green-600" />
              </div>
              <h4 className="text-2xl font-bold text-slate-800 mb-2">
                Gửi Yêu Cầu Thành Công!
              </h4>
              <p className="text-gray-500 mb-8 max-w-xs mx-auto">
                Cảm ơn bạn đã đặt phòng. Nhân viên sẽ liên hệ xác nhận trong
                vòng 15 phút.
              </p>
              <button
                onClick={onClose}
                className="bg-slate-800 text-white px-8 py-3 rounded-full font-bold uppercase text-sm hover:bg-primary transition-colors"
              >
                Đóng cửa sổ
              </button>
            </div>
          )}

          {status !== "success" && (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* INPUT ẨN ĐỂ CHỨA GIÁ TRỊ NGÀY GỬI LÊN FORM */}
              <input
                type="hidden"
                name="checkin"
                value={checkIn ? format(checkIn, "yyyy-MM-dd") : ""}
              />
              <input
                type="hidden"
                name="checkout"
                value={checkOut ? format(checkOut, "yyyy-MM-dd") : ""}
              />

              <div className="grid grid-cols-1 grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                    Họ và tên *
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-3 top-3 text-gray-400"
                    />
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full border border-gray-300 rounded p-2 pl-10 text-sm focus:border-primary focus:outline-none"
                      placeholder="Nguyễn Văn A"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                    Số điện thoại *
                  </label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-3 top-3 text-gray-400"
                    />
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full border border-gray-300 rounded p-2 pl-10 text-sm focus:border-primary focus:outline-none"
                      placeholder="0912..."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-3 top-3 text-gray-400"
                    />
                    <input
                      type="email"
                      name="email"
                      className="w-full border border-gray-300 rounded p-2 pl-10 text-sm focus:border-primary focus:outline-none"
                      placeholder="example@gmail.com"
                    />
                  </div>
                </div>

                {/* NGÀY NHẬN - Dùng SmartDatePicker */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                    Ngày nhận
                  </label>
                  <SmartDatePicker
                    selectedDate={checkIn}
                    onChange={(d) => setCheckIn(d)}
                    placeholder="dd/mm/yyyy"
                    roomName={roomName} // Truyền tên phòng vào để lọc
                  />
                </div>

                {/* NGÀY TRẢ - Dùng SmartDatePicker */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                    Ngày trả
                  </label>
                  <SmartDatePicker
                    selectedDate={checkOut}
                    onChange={(d) => setCheckOut(d)}
                    placeholder="dd/mm/yyyy"
                    minDate={checkIn || new Date()}
                    roomName={roomName} // Truyền tên phòng vào để lọc
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                    Số lượng khách
                  </label>
                  <select
                    name="guests"
                    className="w-full border border-gray-300 rounded p-2 text-sm focus:border-primary focus:outline-none"
                  >
                    <option value="1">1 Người</option>
                    <option value="2">2 Người</option>
                    <option value="3-4">3-4 Người</option>
                    <option value="5+">Trên 5 Người</option>
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                    Lời nhắn đặc biệt
                  </label>
                  <textarea
                    name="message"
                    rows={2}
                    className="w-full border border-gray-300 rounded p-2 text-sm focus:border-primary focus:outline-none"
                    placeholder="Ví dụ: Cần check-in sớm..."
                  ></textarea>
                </div>
              </div>

              {status === "error" && (
                <div className="p-3 bg-red-50 text-red-600 text-xs rounded border border-red-100 text-center">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-dark text-white font-bold uppercase tracking-widest py-3 rounded mt-2 hover:bg-primary transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="animate-spin" size={20} /> Đang Gửi...
                  </>
                ) : (
                  "Gửi Yêu Cầu Đặt Phòng"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
