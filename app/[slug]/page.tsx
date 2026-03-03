import { PostProps } from "@assets/props/PropsPost";
import BlogCard from "@components/client/blog/BlogCard";
import BookingForm from "@components/client/booking/BookingForm";
import RoomHero from "@components/client/room-detail/RoomHero";
import { find } from "@config/lib/api";
import Image from "next/image";
import Link from "next/link";

export default async function BlogPage({
  params,
}: {
  params: { slug: string };
}) {
  const [Posts, Config, Products] = await Promise.all([
    find("Posts"),
    find("Config"),
    find("Products"),
  ]);
  const News = Posts?.filter((item) => item.level0 === "tin-tuc");
  const Data: any = Posts.find(
    (item) => item.url.split("?poid")[0] === params.slug,
  );
  return (
    <main className="bg-white min-h-screen pt-[132px] pb-20">
      {/* Header Title */}
      <section className="relative h-[60vh] w-full flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src={Data?.image}
            alt={Data?.title}
            fill
            className="object-cover brightness-75"
            priority
          />
        </div>

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-2">
            {Data?.title}
          </h1>
          <p className="text-sm font-light italic tracking-wider">
            {Data?.level0} | View Vườn
          </p>
        </div>

        {/* Anchor Navigation */}
        <div className="absolute bottom-8 left-0 w-full flex justify-center space-x-8 text-xs font-bold uppercase tracking-widest text-white/80">
          <Link href="#overview" className="hover:text-white transition-colors">
            Thông tin phòng
          </Link>
          <Link
            href="#amenities"
            className="hover:text-white transition-colors"
          >
            Tiện Nghi & Dịch Vụ
          </Link>
          <Link href="#gallery" className="hover:text-white transition-colors">
            Không gian
          </Link>
        </div>
      </section>

      <div className="d:container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          {/* CỘT TRÁI: Danh sách bài viết */}
          <div
            className="lg:col-span-2 ck-content py-10 min-h-screen"
            dangerouslySetInnerHTML={{
              __html: Data?.content ? Data.content : "",
            }}
          ></div>

          {/* CỘT PHẢI: Form đặt phòng (Sticky) */}
          <div className="lg:col-span-1 h-full hidden lg:block">
            <div className="sticky top-24">
              {/* Tái sử dụng component BookingForm */}
              <BookingForm Config={Config} Products={Products} />

              {/* Widget Bài viết mới nhất (Optional - Thường sidebar có thêm cái này) */}
              <div className="mt-8 bg-gray-50 p-6 rounded-lg">
                <h3 className="font-serif font-bold text-lg mb-4 border-b pb-2">
                  Bài viết nổi bật
                </h3>
                <ul className="space-y-4">
                  {News.slice(0, 3).map((post) => (
                    <li
                      key={post.id}
                      className="flex gap-3 items-center group cursor-pointer"
                    >
                      <div className="w-16 h-16 relative flex-shrink-0 overflow-hidden rounded">
                        <Image
                          src={post.image}
                          alt="thumb"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <h4 className="text-sm font-medium leading-tight group-hover:text-primary line-clamp-2">
                        {post.title}
                      </h4>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
