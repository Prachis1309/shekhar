// pages/index.js
import Link from 'next/link';
import Head from 'next/head'; // Added import
import Header from '../components/Header';
import Footer from '../components/Footer';
import MainArticleCard from '../components/MainArticleCard';
import SideArticleCard from '../components/SideArticleCard';

// 1. Fetch Data with getStaticProps and ISR
export async function getStaticProps() {
  // In a real app, this would be a fetch call to an external API
  const mockNews = await import('../data/mockNews.json');
  const articles = mockNews.default;

  return {
    props: {
      articles,
    },
    // ISR: Revalidate the page every 60 seconds
    revalidate: 60, 
  };
}

export default function Home({ articles }) {
  if (!articles || articles.length === 0) {
    return <div>Loading or No Articles Found...</div>;
  }

  const featuredArticle = articles[0];
  const sideArticles = articles.slice(1);

  return (
    <>
      {/* 2. SEO / Metadata */}
      <Head>
        <title>LiveHindustan Clone | Breaking News</title>
        <meta name="description" content="A simplified front-page clone of LiveHindustan using Next.js and Tailwind CSS." />
      </Head>

      <Header />

      <main className="container mx-auto px-4 py-4 md:py-6">
        <h1 className="text-3xl md:text-4xl font-bold text-red-600 mb-6 border-b-2 border-red-600 pb-2">
          📰 Breaking News
        </h1>
        
        {/* 3. Responsive Layout: Grid for Desktop, Stacked for Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Feature (2/3 width on desktop) */}
          <div className="md:col-span-2">
            <MainArticleCard article={featuredArticle} />
          </div>

          {/* Side Articles (1/3 width on desktop) */}
          <div className="md:col-span-1 space-y-4">
            <h2 className="text-xl font-bold border-b pb-1 text-gray-800">Latest Stories</h2>
            {sideArticles.map((article) => (
              <SideArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}