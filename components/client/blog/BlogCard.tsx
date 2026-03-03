import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { PostProps } from "@assets/props/PropsPost";

export default function BlogCard({ post }: { post: PostProps }) {
  return (
    <article className="flex flex-col mb-16 group">
      {/* Hình ảnh */}
      <Link
        href={`/${post.url}`}
        className="block overflow-hidden rounded-lg mb-6 relative h-[300px] md:h-[400px]"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {/* Badge ngày tháng (Optional style) */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-widest text-dark rounded">
          {post.date}
        </div>
      </Link>

      {/* Nội dung */}
      <div className="flex flex-col items-start">
        <div className="flex items-center text-gray-400 text-xs mb-3 gap-2 uppercase tracking-widest font-bold">
          <span>News</span>
          <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
          <span>Caty Homestay </span>
        </div>

        <h2 className="text-2xl md:text-3xl font-serif font-bold text-dark mb-4 leading-tight group-hover:text-primary transition-colors cursor-pointer">
          <Link href={`/${post.url}`}>{post.title}</Link>
        </h2>

        <p className="text-gray-500 leading-relaxed mb-6 line-clamp-3">
          {post.description}
        </p>

        <Link
          href={`/${post.url}`}
          className="text-xs font-bold uppercase tracking-widest border-b border-gray-300 pb-1 hover:text-primary hover:border-primary transition-all"
        >
          Đọc tiếp
        </Link>
      </div>
    </article>
  );
}
