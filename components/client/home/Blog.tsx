import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { PostProps } from "@assets/props/PropsPost";

interface BlogSectionProps {
  Data: PostProps[];
}

export default function BlogSection({ Data }: BlogSectionProps) {
  const PostData = Data?.filter((item) => item.level0 === "tin-tuc");
  return (
    <section className="py-20 bg-gray-50">
      <div className="d:container mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-2">
            Cẩm nang du lịch
          </h3>
          <h2 className="text-4xl font-serif text-dark">Tin Tức & Sự Kiện</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PostData.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-wide rounded">
                  Travel
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-gray-400 text-xs mb-3 gap-2">
                  <Calendar size={14} />
                  <span>{post.date}</span>
                </div>

                <h3 className="text-xl font-serif font-bold mb-3 line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                  <Link href={`/${post.url}`}>{post.title}</Link>
                </h3>

                <p className="text-gray-600 text-sm line-clamp-3 mb-6 flex-grow">
                  {post.description}
                </p>

                <Link
                  href={`/${post.url}`}
                  className="inline-flex items-center text-primary font-bold uppercase text-xs tracking-widest hover:underline"
                >
                  Đọc thêm <ArrowRight size={14} className="ml-2" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
