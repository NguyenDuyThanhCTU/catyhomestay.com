"use client";
import { useState } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import Link from "next/link";

// Dữ liệu nội dung chi tiết dựa trên ảnh mẫu (image_873170.png)
const servicesData = [
  {
    id: 1,
    title: "Dịch Vụ Thuê Xe",
    content: (
      <div className="text-sm text-gray-700 space-y-4 pt-2 pb-6 pl-4 md:pl-8">
        <p>
          Caty Homestay cung cấp dịch vụ thuê xe máy và oto. Các xe sử dụng đều
          là xe tay ga đời mới được kiểm tra và{" "}
          <span className="font-bold">bảo dưỡng</span> định kỳ hàng tháng. Đem
          đến cho khách hàng sự an tâm cho khách hàng khi sử dụng.
        </p>
        <ul className="list-decimal list-inside space-y-1 font-medium">
          <li>
            Giá thuê xe: <span className="font-bold">120.000đ/ 1 ngày.</span>
          </li>
          <li>
            Giá thuê oto 7 chỗ có lái:{" "}
            <span className="font-bold">1.200.000đ /1 ngày.</span>
          </li>
          <li>
            Giá thuê oto 7 chỗ tự lái:{" "}
            <span className="font-bold">900.000đ / 1 ngày.</span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: 2,
    title: "Dịch Vụ Ăn Uống",
    content: (
      <div className="text-sm text-gray-700 space-y-4 pt-2 pb-6 pl-4 md:pl-8">
        <p>Caty Homestay cung cấp dịch vụ ăn uống bao gồm:</p>
        <ul className="list-decimal list-inside space-y-1">
          <li>Cơm gia đình theo hình thức chọn món trên menu.</li>
          <li>BBQ ngoài trời.</li>
          <li>Đồ uống có cồn.</li>
          <li>Đồ uống không cồn.</li>
        </ul>
        <p>
          Tất cả nguyên liệu đều được chúng tôi nhập trực tiếp từ các đơn vị
          thực phẩm sạch tại Phan Thiết như:{" "}
          <span className="font-bold">
            Bách Hóa Xanh, các trang trại Oganic...
          </span>{" "}
          Về rau chúng tôi có <span className="font-bold">vườn rau sạch</span>{" "}
          phục vụ khách hàng. Luôn đảm bảo tốt nhất an toàn thực phẩm.
        </p>
      </div>
    ),
  },
  {
    id: 3,
    title: "Dịch Vụ Du Lịch",
    content: (
      <div className="text-sm text-gray-700 space-y-4 pt-2 pb-6 pl-4 md:pl-8">
        <p>
          Nếu như bạn đến Phan Thiết lần đầu cần hướng dẫn viên những điểm tham
          quan chúng tôi có thể giúp bạn. Với đội ngũ người bản xứ Phan Thiết
          chúng tôi đem đến những trải nghiệm cực tốt cho khách hàng.
        </p>
        <p className="font-bold">Các dịch vụ du lịch bao gồm:</p>
        <ul className="list-decimal list-inside space-y-1">
          <li>Cắm trại trên núi, tổ chức BBQ trên đồi.</li>
          <li>Hoạt động hái nấm, cắm trại.</li>
        </ul>
        <p className="italic text-gray-500">
          Các dịch vụ đang được cập nhật thêm.
        </p>
      </div>
    ),
  },
];

export default function ServiceList() {
  // State để lưu id của item đang mở (nếu muốn mở nhiều cùng lúc thì dùng mảng)
  // Ở đây mình làm logic: Click cái nào mở cái đó, click lại thì đóng.
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems(
      (prev) =>
        prev.includes(id)
          ? prev.filter((item) => item !== id) // Đóng nếu đang mở
          : [...prev, id], // Mở thêm
    );
  };

  return (
    <div className="border-t border-gray-200 mt-8">
      {servicesData.map((item) => {
        const isOpen = openItems.includes(item.id);

        return (
          <div key={item.id} className="border-b border-gray-100">
            {/* Header Clickable */}
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-center py-4 group hover:pl-2 transition-all duration-300 focus:outline-none"
            >
              {isOpen ? (
                <ChevronDown
                  size={18}
                  className="text-dark mr-2 transition-transform"
                />
              ) : (
                <ChevronRight
                  size={18}
                  className="text-gray-400 group-hover:text-primary mr-2 transition-transform"
                />
              )}

              <span
                className={`font-bold text-sm uppercase tracking-wide ${
                  isOpen
                    ? "text-dark"
                    : "text-gray-700 group-hover:text-primary"
                }`}
              >
                {item.title}
              </span>
            </button>

            {/* Content Body with Transition */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
