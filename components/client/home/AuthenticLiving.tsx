"use client";
import { CollectionProps } from "@assets/props/Props";
import { ContactProps } from "@assets/props/PropsConfig";
import { LocalFindById } from "@components/items/Handle";
import Image from "next/image";
import Link from "next/link";

interface AuthenticLivingProps {
  Data: CollectionProps[];
  Config: Array<any>;
}

export default function AuthenticLiving({
  Data,
  Config,
}: AuthenticLivingProps) {
  const ContactData: ContactProps = LocalFindById(Config, "contact");

  return (
    <section className="py-20 bg-white">
      <div className="d:container mx-auto px-4">
        {/* Header Text */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">
            Sống Thật
          </h2>
          <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-12">
            {ContactData?.CompanyAddress}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left text-sm text-gray-600 leading-relaxed">
            <p>
              Khám phá một Homestay là xác định được một khía cạnh mới của sự
              đầy đủ, tiện nghi và trải nghiệm. Đừng lừa dối khách hàng bằng
              những bức ảnh sửa tung mắt!
            </p>
            <p>
              Không gian sân vườn đúng chất và tổng quan. Đừng quá quan tâm đến
              những bức ảnh ảo trên mạng về những thứ điển hình. Bằng cách nào
              đó tôi sẽ cho bạn thấy sự tử tế thêm chút sự tận tâm sẽ làm chúng
              ta có những trải nghiệm tuyệt vời hơn. Không gian yên tĩnh với
              khung cảnh núi đồi rộng lớn thêm chút hương vị của chuông Caty
              Homestay và ly cafe. Bạn thực sự cảm nhận được điều mình cần.
            </p>
          </div>

          <div className="mt-8 text-left">
            <Link
              href="/lien-he"
              className="inline-block border border-dark px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-dark hover:text-white transition-all"
            >
              Tìm hiểu thêm
            </Link>
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Data?.map((item, idx) => (
            <div
              key={idx}
              className="relative h-64 md:h-80 w-full overflow-hidden group"
            >
              <Image
                src={item?.image}
                alt="Colorful House"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>

        {/* Button xem toàn bộ ảnh (Nằm giữa 2 section như trong hình) */}
        <div className="text-center mt-12 mb-8">
          <Link
            href="https://www.facebook.com/profile.php?id=61588427480390"
            target="_blank"
            className="inline-block border border-gray-300 px-8 py-3 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500 hover:border-dark hover:text-dark transition-all"
          >
            Xem thêm toàn bộ ảnh tại Caty Homestay Phan Thiết
          </Link>
        </div>
      </div>
    </section>
  );
}
