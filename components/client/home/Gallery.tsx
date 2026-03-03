import Image from "next/image";

export default function GallerySection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="d:container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">
              Thư viện ảnh
            </h3>
            <h2 className="text-4xl font-serif text-dark mb-4">
              Góc Nhỏ Bình Yên
            </h2>
            <p className="text-gray-500">
              Mỗi góc nhỏ tại Caty Homestay đều chứa đựng một câu chuyện. Nơi
              bạn có thể thả hồn vào những trang sách, hay đơn giản là ngắm nhìn
              những vạt nắng chiều.
            </p>
          </div>
          <button className="hidden md:block px-6 py-2 border border-dark hover:bg-dark hover:text-white transition-all uppercase text-sm tracking-wider mt-4 md:mt-0">
            Xem tất cả
          </button>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[600px] md:h-[500px]">
          {/* Ảnh lớn bên trái */}
          <div className="md:col-span-2 md:row-span-2 relative rounded-lg overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop"
              alt="Relaxing corner"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
          </div>

          {/* Ảnh nhỏ 1 */}
          <div className="relative rounded-lg overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1499955085172-a92552246406?q=80&w=400&auto=format&fit=crop"
              alt="Detail"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* Ảnh nhỏ 2 */}
          <div className="relative rounded-lg overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1445964047600-cdbdb873673d?q=80&w=400&auto=format&fit=crop"
              alt="Garden"
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* Ảnh ngang dưới cùng bên phải */}
          <div className="md:col-span-2 relative rounded-lg overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1510018572596-e40e2619b412?q=80&w=800&auto=format&fit=crop"
              alt="Kitchen"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
