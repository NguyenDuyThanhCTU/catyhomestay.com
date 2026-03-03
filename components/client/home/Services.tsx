import Image from "next/image";

const services = [
  {
    id: 1,
    title: "Ẩm Thực Địa Phương",
    description:
      "Thưởng thức các món đặc sản Phan Thiết & BBQ sân vườn ấm cúng.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Coffee & Trà Chiều",
    description: "Không gian thưởng trà ngắm hoàng hôn cực chill.",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Thuê Xe Máy",
    description: "Vi vu khám phá mọi ngóc ngách thành phố ngàn hoa.",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Tour Trải Nghiệm",
    description: "Săn mây, hái dâu và cắm trại cùng người bản địa.",
    image:
      "https://images.unsplash.com/photo-1533552873489-d10cb8601618?q=80&w=600&auto=format&fit=crop",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="d:container mx-auto px-4 text-center">
        <div className="mb-12">
          <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">
            Tiện ích đi kèm
          </h3>
          <h2 className="text-4xl font-serif text-dark">Dịch Vụ Tận Tâm</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((item) => (
            <div key={item.id} className="group flex flex-col items-center">
              {/* Hình ảnh tròn/oval */}
              <div className="relative w-48 h-48 mb-6 overflow-hidden rounded-full border-4 border-white shadow-lg group-hover:border-primary transition-colors duration-300">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm max-w-xs mx-auto">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
