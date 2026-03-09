import Image from "next/image";
import Link from "next/link";

export default function AboutIntro() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="d:container mx-auto px-4 space-y-24">
        {/* Block 1: Text Left - Image Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="md:pr-12">
            <h2 className="text-3xl font-serif font-bold text-dark mb-6 leading-tight">
              Trải nghiệm là những gì <br /> chúng tôi ưu tiên.
            </h2>
            <p className="text-gray-600 text-sm leading-loose mb-8">
              Cảm xúc của khách hàng là kim chỉ nam cho mọi hoạt động của Phạm
              Gia Homestay . Chúng tôi không chỉ bán một chỗ ngủ, chúng tôi mang
              đến một không gian để bạn tìm lại chính mình sau những bộn bề cuộc
              sống. Từng nhành hoa, ngọn cỏ đều được chăm chút bằng cả trái tim.
            </p>
            {/* Chữ ký */}
            <div className="font-serif text-4xl text-dark italic">Pham Phi</div>
            <p className="text-xs uppercase tracking-widest mt-2 text-gray-400">
              Co-Founder Caty Homestay
            </p>
          </div>
          <div className="relative h-[400px] w-full shadow-xl rounded-sm overflow-hidden">
            <Image
              src="https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7595016256786_3ed50c6679d8b5d21ccedd04a8a4606f.jpg?alt=media&token=2d45945b-d47c-469e-ba31-fba26f311fd3"
              alt="Experience"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        {/* Block 2: Image Left - Text Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] w-full shadow-xl rounded-sm overflow-hidden order-2 md:order-1">
            <Image
              src="https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7595016268877_147f8fe38bfbc3733ab0e308d01812ba.jpg?alt=media&token=bb103396-a755-42ef-b44d-b0d28dc3589b"
              alt="Quiet Space"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="md:pl-12 order-1 md:order-2">
            <h2 className="text-3xl font-serif font-bold text-dark mb-6 leading-tight">
              Không Gian Yên Tĩnh. Sự <br /> Tỉnh Thức Sau Những Ngày <br /> Làm
              Việc Mệt Mỏi.
            </h2>
            <p className="text-gray-600 text-sm leading-loose">
              Nằm tách biệt với sự ồn ào của phố thị, Caty Homestay mang đến sự
              tĩnh lặng tuyệt đối. Tiếng Caty Homestay reo qua rặng thông, tiếng
              chim hót mỗi sớm mai sẽ là liều thuốc chữa lành tâm hồn hiệu quả
              nhất.
            </p>
            <Link
              href={`https://www.facebook.com/profile.php?id=61588427480390`}
              target="_blank"
              className="mt-8 text-xs font-bold uppercase tracking-widest border-b border-dark pb-1 hover:text-primary hover:border-primary transition-all"
            >
              Xem thêm về chúng tôi
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
