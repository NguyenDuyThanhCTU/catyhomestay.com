import SearchFilterBar from "@components/client/search/SearchFilterBar";
import BookingStrip from "@components/client/services/BookingStrip";
import ServiceHero from "@components/client/services/ServiceHero";
import ServiceList from "@components/client/services/ServiceList";
import Testimonials from "@components/client/services/Testimonials";
import { find } from "@config/lib/api";

export default async function ServicesPage() {
  const [Posts, Config, Products] = await Promise.all([
    find("Posts"),
    find("Config"),
    find("Products"),
  ]);

  return (
    <main className="bg-white min-h-screen pt-[132px] pb-20">
      {/* Header Title (Logo text - Optional based on screenshot layout) */}
      <div className="d:container mx-auto px-4 text-center mb-12">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500">
          Caty Homestay
        </h2>
        <p className="text-[10px] text-gray-400">Chúng Tôi Khác Biệt!</p>
      </div>

      <div className="d:container mx-auto px-4 max-w-7xl">
        {/* Phần 1: Hero Slider */}
        <ServiceHero Data={Posts} Config={Config} />

        {/* Phần 2: Thanh Booking */}
        <div className="mb-12">
          <SearchFilterBar Data={Products} />
        </div>

        {/* Phần 3: Danh sách dịch vụ accordion */}
        <div className="mb-20">
          <ServiceList />
        </div>

        {/* Phần 4: Đánh giá khách hàng */}
        <Testimonials />
      </div>
    </main>
  );
}
