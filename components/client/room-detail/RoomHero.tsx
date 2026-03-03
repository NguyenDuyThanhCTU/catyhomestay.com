import { ProductProps } from "@assets/props/PropsProduct";
import Image from "next/image";
import Link from "next/link";
import slugify from "slugify";

export default function RoomHero({
  Data,
  image,
}: {
  Data: ProductProps;
  image: string;
}) {
  return (
    <section className="relative h-[60vh] w-full flex items-center justify-center">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={Data?.title}
          fill
          className="object-cover brightness-75"
          priority
        />
      </div>

      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-2">
          {Data?.title}
        </h1>
        <p className="text-sm font-light italic tracking-wider">
          {["Phòng Đơn", "Phòng Đôi"].find(
            (item) =>
              slugify(item, { locale: "vi", lower: true }) === Data?.level0,
          )}{" "}
          | View Vườn
        </p>
      </div>

      {/* Anchor Navigation */}
      <div className="absolute bottom-8 left-0 w-full flex justify-center space-x-8 text-xs font-bold uppercase tracking-widest text-white/80">
        <Link href="#overview" className="hover:text-white transition-colors">
          Thông tin phòng
        </Link>
        <Link href="#amenities" className="hover:text-white transition-colors">
          Tiện Nghi & Dịch Vụ
        </Link>
        <Link href="#gallery" className="hover:text-white transition-colors">
          Không gian
        </Link>
      </div>
    </section>
  );
}
