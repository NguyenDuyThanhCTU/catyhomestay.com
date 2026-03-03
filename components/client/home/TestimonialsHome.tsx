import Image from "next/image";
import Link from "next/link";

export default function TestimonialsHome() {
  return (
    <section className="py-20 bg-white">
      <div className="d:container mx-auto px-4 mb-12 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-dark mb-4">
          Lời Chứng Thực
        </h2>
        <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">
          Những khách hàng đã nói gì về chúng tôi
        </p>
      </div>

      {/* Full Width d:container cho phần nội dung dưới */}
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 h-auto lg:h-[500px] ">
          {/* Cột 1: Review Text Box (Chiếm 4 phần) - Màu xanh đen */}
          <div className="lg:col-span-4 bg-[#0f172a] text-white p-12 flex flex-col justify-center">
            <h3 className="text-2xl md:text-3xl font-serif font-bold mb-6 leading-tight">
              Vượt quá mong đợi của chúng tôi
            </h3>
            <p className="text-gray-400 text-xs md:text-sm leading-loose mb-8">
              "Phòng nghĩ thật sang trọng. Homestay duy nhất mình thấy sử dụng
              chăn ga gối đệm xịn và thảm sàn như khách sạn lớn. Nhỏ nhắn nhưng
              ấm cúng và cách âm tốt cho một giấc ngủ sâu."
            </p>
            <Link
              href="/danh-gia"
              className="text-[10px] font-bold uppercase tracking-widest border-b border-gray-500 pb-1 self-start hover:text-white hover:border-white transition-all"
            >
              Xem Đánh Giá
            </Link>
          </div>

          {/* Cột 2: Ảnh lớn Cafe (Chiếm 4 phần) */}
          <div className="lg:col-span-4 relative min-h-[300px] lg:h-full  border-4 border-[#0f172a] ">
            <Image
              src="https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7570470074080_5d1de96307e00c512f927c9aad6aafb4.jpg?alt=media&token=da3a7972-0049-4a90-ae3f-e41ac1afdf63"
              alt="Caty Homestay Cafe"
              fill
              className="object-cover"
            />
            {/* Logo Text Overlay giả lập neon sign trong ảnh */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-white font-bold text-2xl uppercase tracking-widest drop-shadow-lg">
                Caty Homestay
              </h3>
            </div>
          </div>

          {/* Cột 3: 2 Ảnh nhỏ xếp chồng (Chiếm 4 phần) */}
          <div className="lg:col-span-4 grid grid-rows-2 min-h-[300px] lg:h-full">
            <div className="relative w-full h-full border-4 border-[#0f172a]">
              <Image
                src="https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7570470066012_409ee3cd68cc1e5699911ac547f44a5e.jpg?alt=media&token=d9f1b489-7641-42e3-a21d-b05c3eb8fb4c"
                alt="Garden View"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative w-full h-full border-4 border-[#0f172a]">
              <Image
                src="https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7570470062036_a46826a2c2bc3e4a3fe004c029200b19.jpg?alt=media&token=e60ea230-8d45-429f-9868-5d9f0f77311b"
                alt="Night Vibe"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
