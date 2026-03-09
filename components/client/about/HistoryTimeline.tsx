import Image from "next/image";

// Dữ liệu timeline dựa trên ảnh
const historyData = [
  {
    year: "2017 Bắt Đầu",
    content:
      "Khởi nguồn từ một căn nhà gỗ nhỏ trên đồi, với mong muốn tạo ra một điểm dừng chân ấm áp cho các phượt thủ.",
    side: "left",
    image: null,
  },
  {
    year: "2020 Sửa Sang",
    content:
      "Nâng cấp toàn bộ hệ thống phòng ốc, mở rộng khu vực sân vườn và bổ sung thêm các tiện ích BBQ.",
    side: "right",
    image:
      "https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7595016263618_f6c2b64f59cf2cda41dbdb75cfa3a2a3.jpg?alt=media&token=db5d333b-4e70-4057-991d-eacef5fc4ff4",
  },
  {
    year: "2021 Sụt Lún",
    content:
      "Đối mặt với khó khăn lớn về địa chất, chúng tôi buộc phải gia cố lại toàn bộ móng để đảm bảo an toàn tuyệt đối.",
    side: "left",
    image: null,
  },
  {
    year: "2021 Bật Mở Du Lịch",
    content:
      "Sau đại dịch, Caty Homestay mở cửa đón khách trở lại với diện mạo mới, áp dụng quy trình an toàn chuẩn quốc tế.",
    side: "right",
    image: null,
  },
  {
    year: "04/2023 Nâng Cấp",
    content:
      "Đầu tư thêm hệ thống Bungalow biệt lập và khu vực nhà hàng cafe view thung lũng.",
    side: "left",
    image: null,
  },
  {
    year: "05/2023 Quá Trình Chuyển Nhượng Xong",
    content:
      "Hoàn tất thủ tục pháp lý, chính thức đi vào hoạt động với bộ máy quản lý chuyên nghiệp mới.",
    side: "right",
    image:
      "https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7571947241594_8d0ca8414dd8e713eaec28cb9029c0d3.jpg?alt=media&token=1f506474-16c8-46fa-ae26-02e448709b51",
  },
  {
    year: "07/2023 Đi Vào Hoạt Động",
    content:
      "Chính thức vận hành full công suất với 20 phòng và các dịch vụ tour trải nghiệm độc quyền.",
    side: "left",
    image:
      "https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7571947231766_8b225a5195cb3a39390ab64346bcba8f.jpg?alt=media&token=b62867e3-c3e4-435b-8b66-fa819fbd81dc",
  },
];

export default function HistoryTimeline() {
  return (
    <section className="py-20 bg-white relative">
      <div className="d:container mx-auto px-4 relative">
        {/* Đường kẻ dọc trục giữa (chỉ hiện trên Desktop) */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-[1px] bg-black/20 h-full top-0" />

        <div className="space-y-12 md:space-y-0">
          {historyData.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center justify-between w-full relative mb-12 md:mb-24`}
            >
              {/* Dot nằm giữa trục */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-2 h-2 bg-black rounded-full top-6 z-10" />

              {/* Nội dung bên TRÁI (Nếu side = left thì hiện, side = right thì để trống để đẩy cột kia sang phải) */}
              <div
                className={`w-full md:w-[45%] ${
                  item.side === "left"
                    ? "md:text-right order-2 md:order-1"
                    : "order-2 md:order-1 invisible hidden md:block"
                }`}
              >
                {item.side === "left" && <TimelineContent item={item} />}
              </div>

              {/* Nội dung bên PHẢI */}
              <div
                className={`w-full md:w-[45%] ${
                  item.side === "right"
                    ? "md:text-left order-2 md:order-2"
                    : "order-2 md:order-2 invisible hidden md:block"
                }`}
              >
                {item.side === "right" && <TimelineContent item={item} />}
              </div>

              {/* Mobile: Chỉ hiển thị content, không chia cột */}
              <div className="md:hidden w-full pl-8 border-l border-gray-200 relative">
                <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-black rounded-full" />
                <TimelineContent item={item} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Component con hiển thị nội dung từng mốc
function TimelineContent({ item }: { item: any }) {
  return (
    <div className="group">
      <h3 className="text-2xl font-serif font-bold text-dark mb-4">
        {item.year}
      </h3>

      {item.image && (
        <div className="relative h-48 w-full md:w-full overflow-hidden rounded mb-4 shadow-md">
          <Image
            src={item.image}
            alt={item.year}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      <p className="text-sm text-gray-500 leading-relaxed max-w-md ml-auto mr-auto md:mx-0">
        {item.content}
      </p>
    </div>
  );
}
