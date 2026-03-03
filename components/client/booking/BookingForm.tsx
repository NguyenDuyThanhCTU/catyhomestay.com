"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { format } from "date-fns";
import SmartDatePicker from "./SmartDatePicker";
import { ContactProps } from "@assets/props/PropsConfig";
import { LocalFindById } from "@components/items/Handle";
import { ProductProps } from "@assets/props/PropsProduct";

interface BookingFormProps {
  Config: Array<any>;
  Products: ProductProps[];
}

export default function BookingForm({ Config, Products }: BookingFormProps) {
  const router = useRouter();

  // State quản lý dữ liệu
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [adults, setAdults] = useState("1");
  const [children, setChildren] = useState("0");

  // Khởi tạo RoomName mặc định là phòng đầu tiên nếu có danh sách Products
  const [RoomName, setRoomName] = useState("");

  useEffect(() => {
    if (Products && Products.length > 0) {
      setRoomName(Products[0].title);
    }
  }, [Products]);

  // Xử lý tìm kiếm -> Chuyển hướng sang trang /search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();

    // Format ngày thành chuỗi yyyy-MM-dd để gửi lên URL
    if (checkIn) params.set("checkin", format(checkIn, "yyyy-MM-dd"));
    if (checkOut) params.set("checkout", format(checkOut, "yyyy-MM-dd"));

    params.set("adult", adults);
    params.set("children", children);

    // Gửi thêm tên phòng lên URL để trang Search biết user đang tìm phòng nào (Optional)
    if (RoomName) params.set("roomName", RoomName);

    // Chuyển hướng đến trang kết quả
    router.push(`/search?${params.toString()}`);
  };

  const ContactData: ContactProps = LocalFindById(Config, "contact");

  return (
    <div className="bg-[#f9f9f9] p-8 rounded-sm sticky top-24 transition-all duration-300 shadow-sm border border-gray-100">
      {/* --- FORM SECTION --- */}
      <div className="mb-12">
        <h3 className="text-sm font-bold uppercase tracking-widest text-dark mb-2">
          ĐẶT PHÒNG NGAY
        </h3>
        <p className="text-[11px] text-gray-500 mb-8 italic">
          Required fields are followed by{" "}
          <span className="underline decoration-dotted">*</span>
        </p>

        <form onSubmit={handleSearch} className="space-y-6">
          {/* Select Loại Phòng */}
          <div>
            <label className="block text-sm font-bold text-dark mb-2">
              Loại phòng
            </label>
            <div className="relative">
              <select
                className="w-full bg-white border border-gray-400 p-3 pr-8 text-dark font-bold focus:outline-none appearance-none rounded-none text-sm"
                value={RoomName}
                onChange={(e) => {
                  setRoomName(e.target.value);
                  // Reset ngày khi đổi phòng để tránh lỗi logic (ngày đã chọn có thể bị chặn ở phòng mới)
                  setCheckIn(null);
                  setCheckOut(null);
                }}
              >
                {Products?.map((room) => (
                  <option key={room.id} value={room.title}>
                    {room.title}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="absolute right-3 top-4 text-gray-500 pointer-events-none"
              />
            </div>
          </div>

          {/* Check-in với SmartDatePicker */}
          <div>
            <label className="block text-sm font-bold text-dark mb-1">
              Check-in:{" "}
              <span className="underline decoration-dotted cursor-help">*</span>
            </label>
            <SmartDatePicker
              selectedDate={checkIn}
              onChange={(date) => setCheckIn(date)}
              placeholder="dd/mm/yyyy"
              roomName={RoomName} // <--- QUAN TRỌNG: Truyền RoomName để lọc ngày
            />
          </div>

          {/* Check-out với SmartDatePicker */}
          <div>
            <label className="block text-sm font-bold text-dark mb-1">
              Check-out:{" "}
              <span className="underline decoration-dotted cursor-help">*</span>
            </label>
            <SmartDatePicker
              selectedDate={checkOut}
              onChange={(date) => setCheckOut(date)}
              placeholder="dd/mm/yyyy"
              minDate={checkIn || new Date()} // Ngày trả phải sau ngày nhận
              roomName={RoomName} // <--- QUAN TRỌNG: Truyền RoomName để lọc ngày
            />
          </div>

          {/* Select Group (Người lớn / Trẻ em) */}
          <div className="grid grid-cols-2 gap-4">
            {/* Người lớn */}
            <div>
              <label className="block text-sm font-bold text-dark mb-2">
                Người lớn:
              </label>
              <div className="relative">
                <select
                  className="w-full bg-white border border-gray-400 p-3 pr-8 text-dark font-bold focus:outline-none appearance-none rounded-none text-sm"
                  value={adults}
                  onChange={(e) => setAdults(e.target.value)}
                >
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="absolute right-3 top-4 text-gray-500 pointer-events-none"
                />
              </div>
            </div>

            {/* Trẻ em */}
            <div>
              <label className="block text-sm font-bold text-dark mb-2">
                Trẻ em:
              </label>
              <div className="relative">
                <select
                  className="w-full bg-white border border-gray-400 p-3 pr-8 text-dark font-bold focus:outline-none appearance-none rounded-none text-sm"
                  value={children}
                  onChange={(e) => setChildren(e.target.value)}
                >
                  {[0, 1, 2, 3].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="absolute right-3 top-4 text-gray-500 pointer-events-none"
                />
              </div>
            </div>
          </div>

          {/* Button TÌM KIẾM */}
          <button
            type="submit"
            className="w-full bg-[#0f172a] text-white font-bold uppercase tracking-[0.1em] py-4 mt-4 hover:bg-primary transition-colors text-xs md:text-sm"
          >
            TÌM KIẾM
          </button>
        </form>
      </div>

      {/* --- INFO SECTION (Footer bên dưới form) --- */}
      <div className="pt-8 border-t border-transparent">
        <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-dark mb-6">
          THÔNG TIN HOMESTAY
        </h3>

        <div className="space-y-4 text-sm text-dark font-medium leading-relaxed">
          <div>
            <p className="font-bold text-base mb-1">Caty Homestay </p>
            <p>{ContactData?.CompanyAddress}</p>
          </div>

          <div className="pt-2">
            <p>
              Đặt Phòng:{" "}
              <span className="font-bold">
                {ContactData?.Hotline}
                {ContactData?.PhoneNumber && ` - ${ContactData?.PhoneNumber}`}
              </span>
            </p>
          </div>

          <div className="pt-1">
            <p>
              Mail: <span className="font-bold">{ContactData?.Email}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
