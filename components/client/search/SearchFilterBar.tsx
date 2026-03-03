"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search, Users, Calendar, ChevronDown } from "lucide-react";
import SmartDatePicker from "../booking/SmartDatePicker";
import { format } from "date-fns";
import { ProductProps } from "@assets/props/PropsProduct";

interface SearchFilterBarProps {
  Data: ProductProps[];
}

export default function SearchFilterBar({ Data }: SearchFilterBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Lấy giá trị mặc định từ URL hoặc để trống
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [adult, setAdult] = useState(searchParams.get("adult") || "1");
  const [children, setChildren] = useState(searchParams.get("children") || "0");
  const [RoomName, setRoomName] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();

    // Format ngày thành chuỗi yyyy-MM-dd để gửi lên URL
    if (checkIn) params.set("checkin", format(checkIn, "yyyy-MM-dd"));
    if (checkOut) params.set("checkout", format(checkOut, "yyyy-MM-dd"));

    params.set("adult", adult);
    params.set("children", children);

    // Gửi thêm tên phòng lên URL để trang Search biết user đang tìm phòng nào (Optional)
    if (RoomName) params.set("roomName", RoomName);

    // Chuyển hướng đến trang kết quả
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-100">
      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row gap-4 items-end"
      >
        {/* Check-in */}
        <div className="w-full">
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1 flex items-center gap-1">
            <Calendar size={12} /> Nhận phòng
          </label>
          <SmartDatePicker
            selectedDate={checkIn}
            onChange={(date) => setCheckIn(date)}
            placeholder="dd/mm/yyyy"
            roomName={RoomName} // <--- QUAN TRỌNG: Truyền RoomName để lọc ngày
          />
        </div>

        {/* Check-out */}
        <div className="w-full">
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1 flex items-center gap-1">
            <Calendar size={12} /> Trả phòng
          </label>
          <SmartDatePicker
            selectedDate={checkOut}
            onChange={(date) => setCheckOut(date)}
            placeholder="dd/mm/yyyy"
            minDate={checkIn || new Date()} // Ngày trả phải sau ngày nhận
            roomName={RoomName} // <--- QUAN TRỌNG: Truyền RoomName để lọc ngày
          />
        </div>
        <div className="w-full">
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
              {Data?.map((room) => (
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
        {/* Người lớn */}
        <div className="d:w-auto p:w-full">
          <label className="block w-max text-xs font-bold text-gray-500 uppercase mb-1 flex items-center gap-1">
            <Users size={12} /> Số lượng
          </label>
          <select
            value={adult}
            onChange={(e) => setAdult(e.target.value)}
            className="w-full border border-gray-300 rounded p-2 text-sm focus:border-primary focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} Khách
              </option>
            ))}
          </select>
        </div>

        {/* Trẻ em */}

        {/* Nút Submit */}
        <button
          type="submit"
          className="w-full md:w-auto bg-dark text-white h-[38px] px-6 rounded font-bold uppercase text-sm hover:bg-primary transition-colors flex items-center justify-center gap-2"
        >
          <Search size={16} /> Tìm
        </button>
      </form>
    </div>
  );
}
