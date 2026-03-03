"use client";
import { ContactProps } from "@assets/props/PropsConfig";
import { ProductProps } from "@assets/props/PropsProduct";
import { LocalFindById } from "@components/items/Handle";
import { User, Maximize, Mountain, Wind, Bed } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import BookingModal from "../booking/BookingModal";

interface RoomContentProps {
  Data: ProductProps;
  Config: Array<any>;
}

export default function RoomContent({ Data, Config }: RoomContentProps) {
  const ContactData: ContactProps = LocalFindById(Config, "contact");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleBookClick = () => {
    setIsModalOpen(true);
  };
  return (
    <section id="overview" className="bg-white py-20">
      <div className="d:container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* LEFT: Description Text */}
          <div
            dangerouslySetInnerHTML={{
              __html: Data?.describe ? Data.describe : "",
            }}
            className="lg:col-span-2 text-gray-600 text-sm leading-loose space-y-6 ck-content"
          ></div>

          {/* RIGHT: Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-sm border border-gray-100 shadow-sm sticky top-24">
              <div className="mb-6">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">
                  From
                </span>
                {Data?.price ? (
                  <span className="text-4xl font-serif font-bold text-dark">
                    {Data?.price} ₫
                  </span>
                ) : (
                  <span className="text-4xl font-serif font-bold text-dark">
                    Giá liên hệ
                  </span>
                )}
              </div>
              <div onClick={handleBookClick}>
                <button className="w-full bg-[#0f172a] text-white py-4 font-bold uppercase tracking-widest text-xs hover:bg-primary transition-colors mb-8">
                  Đặt ngay
                </button>
              </div>

              {/* Icon Info List */}
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <User size={20} className="text-gray-400" />
                  <span>{Data?.field1} Người</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <Bed size={20} className="text-gray-400" />
                  <span>{Data?.field2} Giường</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <Maximize size={20} className="text-gray-400" />
                  <span>{Data?.field3} </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        roomName={Data?.title}
        Email={ContactData?.Email}
      />
    </section>
  );
}
