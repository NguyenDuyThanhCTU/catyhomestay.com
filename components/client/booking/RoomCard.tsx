import Image from "next/image";
import { Check, User, Maximize, Wifi } from "lucide-react";
import { ProductProps } from "@assets/props/PropsProduct";
import Link from "next/link";
import { ContactProps } from "@assets/props/PropsConfig";
import { LocalFindById } from "@components/items/Handle";

export default function RoomCard({
  room,
  Config,
}: {
  room: ProductProps;
  Config: Array<any>;
}) {
  return (
    <div className="flex flex-col mb-16 group">
      {/* Hình ảnh */}
      <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden rounded-lg mb-6">
        <Image
          src={room.image}
          alt={room.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* Thông tin */}
      <div className="flex flex-col items-start">
        <Link
          href={`/booking/${room.url}`}
          className="text-3xl font-serif font-bold text-dark mb-2 group-hover:text-primary transition-colors"
        >
          {room.title}
        </Link>
        {room.price ? (
          <p className="text-primary font-bold text-xl mb-4">
            {room.price}{" "}
            <span className="text-sm text-gray-400 font-normal">/ đêm</span>
          </p>
        ) : (
          <p className="text-primary font-bold text-xl mb-4">Giá liên hệ</p>
        )}

        {/* Thông số cơ bản */}
        <div className="flex space-x-6 text-sm text-gray-500 mb-4 border-b border-gray-100 pb-4 w-full">
          <div className="flex items-center gap-2">
            <User size={16} /> {room.field1} Người
          </div>
          <div className="flex items-center gap-2">
            <Maximize size={16} /> {room.field2}
          </div>
          <div className="flex items-center gap-2">
            <Wifi size={16} /> Free Wifi
          </div>
        </div>

        {/* List tiện ích (Bullet points) */}
        <div className="space-y-2 mb-6">
          <div
            dangerouslySetInnerHTML={{
              __html: room.detail ? room.detail : "",
            }}
            className=" text-sm text-gray-600"
          ></div>
        </div>

        <Link
          href={`/booking/${room.url}`}
          className="bg-slate-900 text-white px-8 py-3 rounded text-sm font-bold uppercase tracking-wider hover:bg-primary transition-colors shadow-md"
        >
          Đặt ngay
        </Link>
      </div>
    </div>
  );
}
