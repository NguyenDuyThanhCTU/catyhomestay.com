"use client";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
// import { vi } from 'date-fns/locale'; // Bật lại nếu bạn muốn tiếng Việt
import { Calendar } from "lucide-react";
import "@styles/datepicker-custom.css";

interface Props {
  selectedDate: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  minDate?: Date;
  roomName?: string; // <--- THÊM PROP NÀY
}

export default function SmartDatePicker({
  selectedDate,
  onChange,
  placeholder,
  minDate,
  roomName,
}: Props) {
  const [blockedDates, setBlockedDates] = useState<Date[]>([]);

  useEffect(() => {
    // Tạo URL API có kèm query roomName nếu có
    const apiUrl = roomName
      ? `/api/blocked-dates?roomName=${encodeURIComponent(roomName)}`
      : "/api/blocked-dates";

    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => {
        const dates = data.blockedDates.map((d: string) => new Date(d));

        setBlockedDates(dates);
      })
      .catch((err) => console.error(err));
  }, [roomName]); // Chạy lại khi roomName thay đổi

  return (
    <div className="relative w-full">
      <DatePicker
        selected={selectedDate}
        onChange={onChange}
        dateFormat="dd/MM/yyyy"
        placeholderText={placeholder}
        minDate={minDate || new Date()}
        excludeDates={blockedDates} // Chặn ngày đã lấy từ API
        className="w-full border border-gray-300 rounded p-2 text-sm focus:border-primary focus:outline-none pl-2" // Style input cho giống modal
        wrapperClassName="w-full"
      />
      <Calendar
        size={16}
        className="absolute right-3 top-2.5 text-gray-400 pointer-events-none"
      />
    </div>
  );
}
