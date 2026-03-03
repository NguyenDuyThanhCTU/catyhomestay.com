import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="relative h-[60vh] w-full flex items-center justify-center">
      <div className="absolute inset-0">
        <Image
          src="https://firebasestorage.googleapis.com/v0/b/isuzusuzukisoctrang.appspot.com/o/z7570470059726_ad0501e4a90051b1bd13b649e022e79b.jpg?alt=media&token=769ee808-cb85-4dfb-91cd-99b0953e0965"
          alt="Da Lat City"
          fill
          className="object-cover brightness-75"
          priority
        />
        {/* Overlay gradient nhẹ để chữ nổi bật */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">
          Caty Homestay Phan Thiết
        </h1>
        <p className="text-sm md:text-base uppercase tracking-widest opacity-90">
          Since 2017
        </p>
      </div>
    </section>
  );
}
