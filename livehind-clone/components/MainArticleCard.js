// components/MainArticleCard.js
import Link from 'next/link';
import Image from 'next/image';

export default function MainArticleCard({ article }) {
  return (
    <Link href={`/news/${article.slug}`} className="block group">
      <div className="relative h-64 w-full mb-4 overflow-hidden rounded-lg">
        {/* Next.js Image Optimization */}
        <Image
          src={article.image}
          alt={article.title}
          fill
          style={{ objectFit: 'cover' }}
          className="transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 66vw"
          priority
        />
      </div>
      <span className="text-sm font-semibold text-red-600 uppercase">
        {article.category}
      </span>
      <h2 className="text-2xl md:text-3xl font-bold mt-1 text-gray-900 group-hover:text-red-700 transition-colors">
        {article.title}
      </h2>
      <p className="text-gray-600 mt-2">{article.summary}</p>
      <p className="text-sm text-gray-500 mt-1">
        Posted: {article.timestamp}
      </p>
    </Link>
  );
}