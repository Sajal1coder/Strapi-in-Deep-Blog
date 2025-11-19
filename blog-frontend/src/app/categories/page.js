import { getCategories } from '@/lib/api';
import Link from 'next/link';

export default async function CategoriesPage() {
  let categories = [];
  let error = null;
  
  try {
    const response = await getCategories();
    categories = response.data || [];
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
              <Link href="/categories" className="text-blue-600 font-medium">
                Categories
              </Link>
              <Link href="/tags" className="text-gray-700 hover:text-blue-600 transition-colors">
                Tags
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Blog Categories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore content organized by topics and themes.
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
        ) : categories.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No categories yet
            </h3>
            <p className="text-gray-600">
              Categories will appear here once you create them in your Strapi admin panel.
            </p>
            <Link 
              href="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors mt-4"
            >
              ← Back to all posts
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <div 
                key={category.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {category.Name}
                </h3>
                {category.Description && (
                  <p className="text-gray-600 mb-4">
                    {category.Description}
                  </p>
                )}
                <div className="text-sm text-gray-500 mb-4">
                  {category.blog_posts?.length || 0} {category.blog_posts?.length === 1 ? 'post' : 'posts'} in this category
                </div>
                {category.blog_posts && category.blog_posts.length > 0 && (
                  <Link 
                    href={`/categories/${category.slug}`}
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    View posts →
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500">
            <p>&copy; 2024 Deep Dive Blog. Built with Strapi and Next.js.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
