import { ProductProps } from "@assets/props/PropsProduct";
import Image from "next/image";
import Link from "next/link";

interface RoomExtraProps {
  Data: ProductProps;
  Products: ProductProps[];
}

export const ProductCard = ({ Data }: { Data: ProductProps }) => {
  return (
    <div className="flex flex-col items-center group">
      <div className="relative w-full h-64 mb-6 overflow-hidden">
        <Image
          src={Data?.image}
          alt="Room 1"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <Link
        href={`/booking/${Data?.url}`}
        className="font-serif font-bold text-xl mb-4 group-hover:text-primary transition-colors"
      >
        {Data?.title}
      </Link>
      <div className="flex justify-center gap-8 text-xs font-bold text-gray-500 mb-6 uppercase tracking-wider">
        <div>
          <span className="block text-2xl text-dark mb-1">{Data?.field1}</span>
          Người
        </div>
        <div>
          <span className="block text-2xl text-dark mb-1">{Data?.field2}</span>
          Giường
        </div>
      </div>
      <Link
        href="#"
        className="text-[10px] font-bold uppercase tracking-widest border-b border-dark pb-1 hover:text-primary hover:border-primary transition-all"
      >
        Đặt ngay {Data?.price && `From: ${Data?.price}đ`}
      </Link>
    </div>
  );
};

export default function RoomExtra({ Data, Products }: RoomExtraProps) {
  return (
    <>
      {/* Gallery Grid */}
      <section
        id="gallery"
        className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-2 bg-white pb-20 px-1 md:px-0"
      >
        {Data?.subimage && (
          <>
            {Data?.subimage.map((item) => (
              <div
                key={item.uid}
                className="relative h-64 md:h-80 w-full overflow-hidden group"
              >
                <Image
                  src={item.url}
                  alt="Detail 1"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </>
        )}
      </section>

      {/* Other Rooms */}
      <section className="bg-white py-20 border-t border-gray-100">
        <div className="d:container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold text-dark mb-2">
            Phòng Khác
          </h2>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-12">
            Đề xuất của Caty
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Room 1 */}
            {Products?.map((item) => (
              <div key={item.id}>
                <ProductCard Data={item} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
