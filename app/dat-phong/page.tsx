import BookingForm from "@components/client/booking/BookingForm";
import RoomCard from "@components/client/booking/RoomCard";
import { find } from "@config/lib/api";

// Dữ liệu giả lập dựa trên ảnh screenshot

export default async function BookingPage() {
  const [Config, Products] = await Promise.all([
    find("Posts"),
    find("Products"),
  ]);
  return (
    <main className="bg-white min-h-screen pt-[132px] pb-20">
      {" "}
      {/* pt-24 để tránh Navbar đè lên */}
      {/* Header Title */}
      <div className="d:container mx-auto px-4 mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">
          Đặt Phòng Tại Caty Homestay
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Chọn cho mình một góc nhỏ bình yên để tận hưởng kỳ nghỉ trọn vẹn tại
          Phan Thiết.
        </p>
      </div>
      <div className="d:container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          {/* CỘT TRÁI: Danh sách phòng */}
          <div className="lg:col-span-2">
            {Products.map((room) => (
              <RoomCard key={room.id} room={room} Config={Config} />
            ))}
          </div>

          {/* CỘT PHẢI: Form đặt phòng (Sticky) */}
          <div className="lg:col-span-1 h-full">
            {/* div bao ngoài để giữ height cho sticky hoạt động tốt */}
            <BookingForm Config={Config} Products={Products} />
          </div>
        </div>
      </div>
    </main>
  );
}
