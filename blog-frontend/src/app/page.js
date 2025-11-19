import { getBlogPosts } from '@/lib/api';
import BlogCard from '@/components/BlogCard';
import Link from 'next/link';

export default async function HomePage() {
  let posts = [];
  let error = null;
  
  try {
    const response = await getBlogPosts();
    posts = response.data || [];
  } catch (err) {
    error = err.message;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Deep Dive Blog
              </Link>
            </h1>
            <nav className="flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
                Home
              </Link>
              <Link href="/categories" className="text-gray-700 hover:text-blue-600 transition-colors">
                Categories
              </Link>
              <Link href="/tags" className="text-gray-700 hover:text-blue-600 transition-colors">
                Tags
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Deep Dive Blog
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore insights, tutorials, and deep dives into web development, 
            technology, and digital innovation.
          </p>
        </div>

        {error ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              Connection Error
            </h3>
            <p className="text-gray-600 mb-4">
              Unable to connect to the Strapi backend. Make sure the Strapi server is running on http://localhost:1337
            </p>
            <p className="text-sm text-gray-500">
              Error: {error}
            </p>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No blog posts yet
            </h3>
            <p className="text-gray-600">
              Start creating content in your Strapi admin panel to see it here!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500">
            <p>&copy; 2024 Deep Dive Blog. Built with Strapi and Next.js.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
