import Image from "next/image";

export default function Difference() {
  const items = [
    {
      title: "Nội thất đầy đủ, tiện nghi",
      image:
        "https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7571947231766_8b225a5195cb3a39390ab64346bcba8f.jpg?alt=media&token=b62867e3-c3e4-435b-8b66-fa819fbd81dc",
    },
    {
      title: "Phòng rộng rãi, sạch sẽ",
      image:
        "https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7571947243473_d7d4af9c42d7486fb4dca98ca8f5421f.jpg?alt=media&token=96593734-3e16-4811-9240-920f11bf1513",
    },
    {
      title: "Khuôn viên mát mẻ, thư giãn",
      image:
        "https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7571947248915_4b59b98e8db16f017788c639cfef5cba.jpg?alt=media&token=4248f2de-2b70-4713-b18b-b7f299d9129b",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="d:container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">
            Sự Khác Biệt
          </h2>
          <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">
            Tận hưởng các tiện ích đa dạng của Caty Homestay
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
          {items.map((item, index) => (
            <div
              key={index}
              className="relative h-64 md:h-80 w-full overflow-hidden group cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Overlay gradient để chữ dễ đọc */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-6 left-0 w-full text-center px-4">
                <h3 className="text-white text-lg font-bold font-sans tracking-wide">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
