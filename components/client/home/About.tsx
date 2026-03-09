import Image from "next/image";

export default function About() {
  return (
    <section className="py-20 bg-secondary/20">
      <div className="d:container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h3 className="text-primary font-bold uppercase tracking-widest text-sm">
              Về chúng tôi
            </h3>
            <h2 className="text-4xl font-serif text-dark leading-tight">
              Hòa mình cùng thiên nhiên <br /> An nhiên tự tại
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Caty Homestay được thiết kế để mang lại cảm giác ấm cúng như ở
              nhà. Từng góc nhỏ đều được chăm chút tỉ mỉ, kết hợp giữa gỗ mộc và
              cây xanh, tạo nên không gian chữa lành tâm hồn cho mọi du khách.
            </p>
            {/* Chữ ký giả lập */}
            <div className="font-serif text-3xl text-primary italic pt-4">
              Caty Team
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative h-[400px] md:h-[500px] w-full rounded-lg overflow-hidden shadow-xl">
            <Image
              src="https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7595016265766_2e258d9b6a7bff99360249a4dee735c0.jpg?alt=media&token=77ca65c3-9480-49ca-a32a-57b058fc3b9d"
              alt="About Caty Homestay "
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
