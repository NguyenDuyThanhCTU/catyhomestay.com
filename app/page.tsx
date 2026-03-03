import { ContactProps } from "@assets/props/PropsConfig";
import About from "@components/client/home/About";
import AuthenticLiving from "@components/client/home/AuthenticLiving";
import BlogSection from "@components/client/home/Blog";
import Difference from "@components/client/home/Difference";
import FeaturedRooms from "@components/client/home/FeaturedRooms";
import GallerySection from "@components/client/home/Gallery";
import Hero from "@components/client/home/Hero";
import ServicesSection from "@components/client/home/Services";
import TestimonialsHome from "@components/client/home/TestimonialsHome";
import { LocalFindById } from "@components/items/Handle";
import { find } from "@config/lib/api";

export default async function Home() {
  const [Posts, Config, Products, Slides, Collections] = await Promise.all([
    find("Posts"),
    find("Config"),
    find("Products"),
    find("Slides"),
    find("Collections"),
  ]);
  const ContactData: ContactProps = LocalFindById(Config, "contact");
  return (
    <>
      <Hero Data={Slides} />
      <About />
      <FeaturedRooms Data={Products} />

      <AuthenticLiving Config={Config} Data={Collections} />
      <Difference />
      <TestimonialsHome />
      {/* <GallerySection /> */}
      {/* <ServicesSection /> */}
      <BlogSection Data={Posts} />
      {/* Call to Action (CTA) cuối trang trước footer - Tăng tỉ lệ chuyển đổi */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="d:container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            Bạn đã sẵn sàng cho kỳ nghỉ?
          </h2>
          <p className="max-w-2xl mx-auto mb-8 text-white/90">
            Đặt phòng ngay hôm nay để nhận ưu đãi giảm giá và trải nghiệm không
            gian sống xanh tại Caty Homestay .
          </p>
          <a
            href={`tel:${ContactData?.Hotline}`}
            className="inline-block bg-white text-primary px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-dark hover:text-white transition-all shadow-lg"
          >
            Đặt phòng ngay
          </a>
        </div>
      </section>
    </>
  );
}
