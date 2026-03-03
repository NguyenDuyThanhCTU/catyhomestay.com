import { Check, Columns } from "lucide-react"; // Dùng icon tượng trưng

export default function RoomAmenities() {
  const amenities = [
    "Miễn phí bữa sáng",
    "Miễn phí nước lọc",
    "Miễn phí bánh quy",
    "Miễn phí cà phê",
  ];

  const services = [
    "Cho Thuê Xe Máy",
    "Hỗ trợ đặt vé tham quan du lịch tại Phan Thiết",
    "Hỗ trợ đặt xe Limousine",
  ];

  return (
    <section id="amenities" className="bg-[#0f172a] text-white py-20">
      <div className="d:container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Column 1: Amenities */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Columns className="text-gray-400" size={24} />
              <h3 className="text-xl font-bold uppercase tracking-widest">
                Tiện nghi
              </h3>
            </div>
            <ul className="space-y-4 pl-9">
              {amenities.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-sm text-gray-300 border-b border-gray-700 pb-2 hover:text-white transition-colors"
                >
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Services */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Columns className="text-gray-400" size={24} />{" "}
              {/* Icon Services tương tự */}
              <h3 className="text-xl font-bold uppercase tracking-widest">
                Dịch vụ
              </h3>
            </div>
            <ul className="space-y-4 pl-9">
              {services.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-sm text-gray-300 border-b border-gray-700 pb-2 hover:text-white transition-colors"
                >
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
