import { PostProps } from "@assets/props/PropsPost";
import BlogCard from "@components/client/blog/BlogCard";
import BookingForm from "@components/client/booking/BookingForm";
import { find } from "@config/lib/api";
import Image from "next/image";

export default async function BlogPage() {
  const [Posts, Config, Products] = await Promise.all([
    find("Posts"),
    find("Config"),
    find("Products"),
  ]);
  const News = Posts?.filter((item) => item.level0 === "tin-tuc");
  return (
    <main className="bg-white min-h-screen pt-[132px] pb-20">
      {/* Header Title */}
      <div className="d:container mx-auto px-4 mb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-dark mb-4">
          Blog
        </h1>
        <p className="text-gray-500 text-sm tracking-widest uppercase">
          Chia sẻ kinh nghiệm & câu chuyện
        </p>
      </div>

      <div className="d:container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
          {/* CỘT TRÁI: Danh sách bài viết */}
          <div className="lg:col-span-2">
            {News.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}

            {/* Pagination (Phân trang) */}
            <div className="flex gap-2 mt-12 border-t border-gray-100 pt-8">
              <span className="w-10 h-10 flex items-center justify-center border border-dark bg-dark text-white font-bold cursor-pointer hover:bg-primary hover:border-primary transition-colors">
                1
              </span>
              <span className="w-10 h-10 flex items-center justify-center border border-gray-200 text-gray-600 font-bold cursor-pointer hover:bg-dark hover:text-white hover:border-dark transition-colors">
                2
              </span>
              <span className="w-10 h-10 flex items-center justify-center border border-gray-200 text-gray-600 font-bold cursor-pointer hover:bg-dark hover:text-white hover:border-dark transition-colors">
                3
              </span>
              <span className="w-10 h-10 flex items-center justify-center text-gray-400">
                ...
              </span>
              <span className="w-10 h-10 flex items-center justify-center border border-gray-200 text-gray-600 font-bold cursor-pointer hover:bg-dark hover:text-white hover:border-dark transition-colors">
                8
              </span>
            </div>
          </div>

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
