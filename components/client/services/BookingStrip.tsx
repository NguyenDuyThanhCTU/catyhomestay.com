"use client";
import { Search } from "lucide-react";

export default function BookingStrip() {
  return (
    <div className="bg-gray-200 p-4 rounded-lg flex flex-col md:flex-row gap-4 items-end shadow-inner">
      <div className="flex-1 w-full">
        <label className="block text-xs font-bold text-gray-500 mb-1">
          Nhận phòng *
        </label>
        <input
          type="date"
          className="w-full p-2 rounded text-sm border-none focus:ring-0"
        />
      </div>

      <div className="flex-1 w-full">
        <label className="block text-xs font-bold text-gray-500 mb-1">
          Trả phòng *
        </label>
        <input
          type="date"
          className="w-full p-2 rounded text-sm border-none focus:ring-0"
        />
      </div>

      <div className="w-full md:w-32">
        <label className="block text-xs font-bold text-gray-500 mb-1">
          Người lớn
        </label>
        <select className="w-full p-2 rounded text-sm border-none bg-white">
          <option>1</option>
          <option>2</option>
        </select>
      </div>

      <div className="w-full md:w-32">
        <label className="block text-xs font-bold text-gray-500 mb-1">
          Trẻ em
        </label>
        <select className="w-full p-2 rounded text-sm border-none bg-white">
          <option>0</option>
          <option>1</option>
        </select>
      </div>

      <button className="w-full md:w-auto bg-[#333] text-white px-8 py-2 rounded text-sm font-bold hover:bg-black transition-colors h-[38px] flex items-center justify-center gap-2">
        TÌM KIẾM
      </button>
    </div>
  );
}
