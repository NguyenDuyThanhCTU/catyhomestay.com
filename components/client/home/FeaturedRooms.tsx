import Image from "next/image";
import { Users, BedDouble, Maximize } from "lucide-react";
import { ProductProps } from "@assets/props/PropsProduct";
import Link from "next/link";

interface FeaturedRoomsProps {
  Data: ProductProps[];
}

export default function FeaturedRooms({ Data }: FeaturedRoomsProps) {
  return (
    <section className="py-20 bg-white">
      <div className="d:container mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">
            Không gian nghỉ ngơi
          </h3>
          <h2 className="text-4xl font-serif text-dark">Lựa Chọn Của Bạn</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Data.map((room) => (
            <div key={room.id} className="group cursor-pointer">
              <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <Link
                href={`/booking/${room.url}`}
                className="text-xl font-serif font-bold my-2 group-hover:text-primary transition-colors"
              >
                {room.title}
              </Link>

              <div className="flex items-center space-x-6 text-gray-500 text-sm mb-4 border-b pb-4">
                <div className="flex items-center gap-2">
                  <Users size={16} /> <span>{room.field1} Người</span>
                </div>
                <div className="flex items-center gap-2">
                  <BedDouble size={16} /> <span>{room.field2} Giường</span>
                </div>
                <div className="flex items-center gap-2">
                  <Maximize size={16} /> <span>{room.field3}</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                {room.price ? (
                  <span className="text-lg font-bold text-primary">
                    {room.price}{" "}
                    <span className="text-xs text-gray-400 font-normal">
                      / đêm
                    </span>
                  </span>
                ) : (
                  <span className="text-lg font-bold text-primary">
                    Giá Liên hệ
                  </span>
                )}

                <Link
                  href={`/booking/${room.url}`}
                  className="text-sm font-bold uppercase tracking-wider border-b-2 border-transparent hover:border-dark transition-all"
                >
                  Xem chi tiết
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
