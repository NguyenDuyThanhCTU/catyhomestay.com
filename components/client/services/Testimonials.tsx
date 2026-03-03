import Image from "next/image";

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Card Trái (Mờ) */}
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-50 opacity-60 scale-90">
          <p className="text-gray-500 text-xs leading-relaxed mb-6 italic">
            "Đến Phan Thiết cũng nhiều lần nhưng chưa homestay nào có dịch vụ
            hái nấm trên đồi. Cực chút nhưng khá vui và đc hít thở không khí
            trong lành..."
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden relative">
              {/* Placeholder Avatar */}
              <Image
                src="https://i.pravatar.cc/150?img=5"
                alt="User"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xs font-bold text-gray-400">Chị Trang</span>
          </div>
        </div>

        {/* Card Giữa (Nổi bật - Focus) */}
        <div className="bg-white p-10 rounded-lg shadow-xl border border-gray-100 relative z-10 scale-105 transform">
          <p className="text-dark font-medium text-sm leading-relaxed mb-6 text-center">
            "Mình và bạn thân ghé Homestay khi đang xây dựng. Nhưng công nhận
            Cocktail ngon và được xem trình diễn phá chế đẹp mắt. Rất đáng trải
            nghiệm."
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden relative border-2 border-primary">
              <Image
                src="https://i.pravatar.cc/150?img=11"
                alt="Anh Nam"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-sm font-bold text-dark">Anh Nam</span>
          </div>
        </div>

        {/* Card Phải (Mờ) */}
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-50 opacity-60 scale-90">
          <p className="text-gray-500 text-xs leading-relaxed mb-6 italic">
            "Món BBQ tại Caty Homestay rất đẹp và đồ ăn nhiều. Các bạn trang trí
            rất cầu kỳ và có hỗ trợ nướng cho khách. Cảm thấy rất chuyên
            nghiệp."
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden relative">
              <Image
                src="https://i.pravatar.cc/150?img=9"
                alt="User"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-xs font-bold text-gray-400">Chị Linh</span>
          </div>
        </div>
      </div>

      {/* Dots Pagination */}
      <div className="flex justify-center gap-2 mt-8">
        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
        <span className="w-2 h-2 rounded-full bg-blue-200"></span>
        <span className="w-2 h-2 rounded-full bg-blue-200"></span>
        <span className="w-2 h-2 rounded-full bg-blue-200"></span>
      </div>
    </section>
  );
}
