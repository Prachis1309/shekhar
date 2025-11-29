// components/SideArticleCard.js
import Link from 'next/link';
import Image from 'next/image';

export default function SideArticleCard({ article }) {
  return (
    <Link href={`/news/${article.slug}`} className="flex space-x-3 group border-b pb-3">
      <div className="relative w-24 h-16 flex-shrink-0 overflow-hidden rounded-md">
        <Image
          src={article.image}
          alt={article.title}
          fill
          style={{ objectFit: 'cover' }}
          className="transition-opacity duration-300 group-hover:opacity-75"
          sizes="100px"
        />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900 leading-snug group-hover:text-red-700 transition-colors">
          {article.title}
        </p>
        <p className="text-xs text-gray-500 mt-1">{article.timestamp}</p>
      </div>
    </Link>
  );
}