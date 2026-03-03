import Image from "next/image";
import Link from "next/link";

import { User, Maximize, Wifi, BedDouble, Search } from "lucide-react";
import SearchFilterBar from "@components/client/search/SearchFilterBar";
import { find } from "@config/lib/api";
import { ProductProps } from "@assets/props/PropsProduct";
import { stringify } from "querystring";
import RoomCard from "@components/client/booking/RoomCard";

// Định nghĩa Interface cho SearchParams
interface SearchPageProps {
  searchParams: {
    checkin?: string;
    checkout?: string;
    adult?: string;
    children?: string;
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  // 1. Lấy thông tin tìm kiếm
  const adultCount: any = searchParams.adult || "1";
  const checkIn = searchParams.checkin;
  const checkOut = searchParams.checkout;

  const [Config, Products] = await Promise.all([
    find("Config"),
    find("Products"),
  ]);
  // 2. Logic Lọc Dữ Liệu (Đơn giản hóa: Chỉ lọc theo số người)
  const filteredRooms = Products.filter((room: ProductProps) => {
    return room.field1 >= adultCount;
  });

  return (
    <main className="bg-gray-50 min-h-screen pt-24 pb-20">
      {/* Header Title */}
      <div className="bg-white border-b border-gray-200 pb-12 pt-8 mb-12">
        <div className="d:container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-dark mb-4">
            Kết Quả Tìm Kiếm
          </h1>
          <p className="text-gray-500 text-sm">
            {checkIn && checkOut
              ? `Tìm thấy ${filteredRooms.length} phòng trống từ ${checkIn} đến ${checkOut} cho ${adultCount} người.`
              : `Hiển thị danh sách phòng phù hợp cho ${adultCount} người trở lên.`}
          </p>
        </div>
      </div>

      <div className="d:container mx-auto px-4">
        {/* Thanh Filter (Client Component) */}
        <div className="mb-12 p:block d:sticky top-24 z-30">
          <SearchFilterBar Data={Products} />
        </div>

        {/* Danh sách kết quả */}
        {filteredRooms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} room={room} Config={Config} />
            ))}
          </div>
        ) : (
          /* Empty State - Khi không tìm thấy phòng */
          <div className="text-center py-20 bg-white rounded-lg shadow-sm">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
              <Search size={32} />
            </div>
            <h3 className="text-xl font-bold text-dark mb-2">
              Không tìm thấy phòng phù hợp
            </h3>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              Rất tiếc, chúng tôi không tìm thấy phòng nào phù hợp với tiêu chí
              số lượng
              <span className="font-bold text-dark">
                {" "}
                {adultCount} người
              </span>{" "}
              của bạn.
            </p>
            <Link
              href="/dat-phong"
              className="inline-block border border-dark px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-dark hover:text-white transition-all"
            >
              Xem tất cả phòng
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
