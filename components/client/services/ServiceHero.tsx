"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PostProps } from "@assets/props/PropsPost";
import { ContactProps } from "@assets/props/PropsConfig";
import { LocalFindById } from "@components/items/Handle";
import Link from "next/link";

// Dữ liệu mẫu các dịch vụ

interface ServiceHeroProps {
  Data: PostProps[];
  Config: Array<any>;
}

export default function ServiceHero({ Data, Config }: ServiceHeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const ContactData: ContactProps = LocalFindById(Config, "contact");

  const services = Data?.filter((item) => item.level0 === "dich-vu");
  const nextService = () => {
    setCurrentIndex((prev) => (prev + 1) % services.length);
  };

  const prevService = () => {
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length);
  };

  const currentService = services[currentIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
      {/* Cột 1: Title & Nav (Chiếm 3 phần) */}
      <div className="lg:col-span-3 flex flex-col justify-center lg:items-end text-right pr-4">
        <div className="flex items-center gap-2 mb-4 justify-end">
          <button
            onClick={prevService}
            className="p-1 hover:text-primary transition-colors"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={nextService}
            className="p-1 hover:text-primary transition-colors"
          >
            <ChevronRight />
          </button>
        </div>

        <h1 className="text-4xl font-serif font-bold text-dark mb-4 leading-tight">
          {currentService.title}
        </h1>
        <p className="text-gray-500 text-sm mb-6 max-w-[200px] ml-auto">
          {currentService.description}
        </p>

        <Link
          href={`/${currentService?.url}`}
          className="text-xs font-bold uppercase tracking-widest border-b border-dark pb-1 hover:text-primary hover:border-primary transition-all"
        >
          Chi tiết
        </Link>
      </div>

      {/* Cột 2: Hình ảnh (Chiếm 5 phần) */}
      <div className="lg:col-span-5 relative h-[500px] w-full shadow-2xl">
        <Image
          src={currentService.image}
          alt={currentService.title}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Cột 3: Nội dung chi tiết (Chiếm 4 phần) */}
      <div className="lg:col-span-4 text-sm text-gray-600 leading-relaxed pl-4 font-semibold">
        <>
          <p className="mb-4">
            Được ra đời 2017. Chính thức 2023 Caty Homestay được trực tiếp vận
            hành và sửa chữa với nhiều nâng cấp đem đến những trải nghiệm tốt
            nhất cho khách lưu trú tại Caty Homestay .
          </p>
          <p className="mb-4">
            Ngoài những Dịch Vụ chúng tôi cung cấp chúng tôi còn có các hoạt
            động thường niên như đốt lửa, chiếu phim vào tất cả các ngày trong
            tuần.
          </p>
          <p className="mb-8">
            Các tiện ích khác như tủ thuốc cá nhân, bếp, bàn làm việc và nhiều
            hơn nữa được Caty Homestay chú trọng quan tâm đến trải nghiệm tốt
            nhất của khách hàng.
          </p>
          <div>
            <h4 className="font-bold text-sm mb-2">Chi Tiết Liên Hệ</h4>
            <p className="text-sm">
              <span className="font-bold">Hotline:</span>{" "}
              <span className="text-red-500 font-bold">
                {ContactData?.Hotline}
              </span>
            </p>
            <p className="text-sm">
              <span className="font-bold">Địa chỉ:</span>{" "}
              <span className="text-blue-500 font-bold">
                {ContactData?.CompanyAddress}
              </span>
            </p>
            <p className="text-sm">
              <span className="font-bold">Mail:</span> {ContactData?.Email}
            </p>
          </div>
        </>
      </div>
    </div>
  );
}
