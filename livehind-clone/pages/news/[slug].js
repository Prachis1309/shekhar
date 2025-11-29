// pages/news/[slug].js
import Head from 'next/head';
import Image from 'next/image';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

// Use a fallback of 'blocking' for better SEO and handling new paths with ISR
export async function getStaticPaths() {
  const mockNews = await import('../../data/mockNews.json');
  const articles = mockNews.default;

  const paths = articles.map((article) => ({
    params: { slug: article.slug },
  }));

  return { paths, fallback: 'blocking' }; 
}

export async function getStaticProps({ params }) {
  const mockNews = await import('../../data/mockNews.json');
  const articles = mockNews.default;
  
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    return { notFound: true };
  }

  return {
    props: { article },
    revalidate: 3600, // Article pages can be revalidated less often (e.g., every hour)
  };
}

export default function ArticlePage({ article }) {
  if (!article) return <div>Article not found.</div>;

  // SEO: Dynamic metadata for article page
  const pageTitle = `${article.title} | LiveHindustan Clone`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={article.summary} />
        {/* SEO Bonus: Structured Data / Open Graph Tags */}
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.summary} />
        <meta property="og:image" content={article.image} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      
      <Header />

      <article className="container mx-auto px-4 py-6 max-w-4xl">
        <p className="text-sm font-semibold text-red-600 uppercase mb-2">
          {article.category} | {article.timestamp}
        </p>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">
          {article.title}
        </h1>
        
        {/* Image Component for Article */}
        <div className="relative w-full h-80 md:h-96 mb-6 overflow-hidden rounded-lg">
          <Image
            src={article.image}
            alt={article.title}
            fill
            style={{ objectFit: 'cover' }}
            sizes="100vw"
          />
        </div>

        {/* Article Body */}
        <div 
          className="prose prose-lg max-w-none text-gray-700 leading-relaxed" 
          dangerouslySetInnerHTML={{ __html: article.content }} 
        />
        
        <div className="mt-8 border-t pt-4 text-sm text-gray-500">
            Source: Mock API
        </div>
      </article>

      <Footer />
    </>
  );
}