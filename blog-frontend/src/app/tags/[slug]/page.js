import { getBlogPosts } from '@/lib/api';
import BlogCard from '@/components/BlogCard';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function TagPage({ params }) {
  const { slug } = await params;
  
  // Get all posts and filter by tag
  const allPostsResponse = await getBlogPosts();
  const allPosts = allPostsResponse.data || [];
  
  // Filter posts that belong to this tag
  const tagPosts = allPosts.filter(post => 
    post.tag?.slug === slug
  );
  
  // Find tag details from the first post
  const tag = tagPosts[0]?.tag;
  
  if (!tag) {
    notFound();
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
              <Link href="/tags" className="text-blue-600 font-medium">
                Tags
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            #{tag.Name}
          </h2>
          {tag.Description && (
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {tag.Description}
            </p>
          )}
        </div>

        {tagPosts.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No posts with this tag yet
            </h3>
            <p className="text-gray-600 mb-4">
              Be the first to create content with this tag!
            </p>
            <div className="space-x-4">
              <Link 
                href="/"
                className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
              >
                ← Back to all posts
              </Link>
              <Link 
                href="/tags"
                className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
              >
                View all tags
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <p className="text-gray-600">
                {tagPosts.length} {tagPosts.length === 1 ? 'post' : 'posts'} with this tag
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tagPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}
      </div>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500">
            <p>&copy; 2024 Deep Dive Blog. Built with Strapi-Next.js.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
