import { getBlogPost } from '@/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

function renderContent(content) {
  if (!content || !Array.isArray(content)) return '';
  
  return content.map((block, index) => {
    switch (block.type) {
      case 'paragraph':
        const text = block.children?.map(child => child.text || '').join('') || '';
        return `<p key=${index} class="mb-4 leading-relaxed">${text}</p>`;
      case 'heading':
        const headingText = block.children?.map(child => child.text || '').join('') || '';
        const level = block.level || 1;
        const headingClass = level === 1 ? 'text-3xl font-bold text-gray-900 mb-6 mt-8' : 
                           level === 2 ? 'text-2xl font-bold text-gray-900 mb-4 mt-6' : 
                           'text-xl font-bold text-gray-900 mb-3 mt-4';
        return `<h${level} key=${index} class="${headingClass}">${headingText}</h${level}>`;
      default:
        return '';
    }
  }).join('');
}

export default async function BlogPostPage({ params }) {
  let post = null;
  let error = null;
  
  try {
    const { slug } = await params;
    const response = await getBlogPost(slug);
    post = response.data;
  } catch (err) {
    error = err.message;
  }

  if (!post && !error) {
    notFound();
  }

  if (error) {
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
              </nav>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
            <Link 
              href="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors mt-4"
            >
              ← Back to all posts
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { Title, Content, FeaturedImages, category, tag, publishDate } = post;
  
  // Handle category structure - it's not in a data array, it's a direct object
  const categoryData = category ? [category] : [];
  const tagData = tag ? [tag] : [];
  
  const imageUrl = FeaturedImages?.data?.attributes?.url 
    ? `http://localhost:1337${FeaturedImages.data.attributes.url}`
    : null;
    
  const formattedDate = publishDate 
    ? new Date(publishDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    : '';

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

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {imageUrl && (
            <div className="relative h-96 w-full">
              <Image
                src={imageUrl}
                alt={Title}
                fill
                className="object-cover"
              />
            </div>
          )}
          
          <div className="p-8 lg:p-12">
            <div className="text-center mb-8">
              {categoryData && categoryData.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {categoryData.map((cat) => (
                    <span 
                      key={cat.id}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full"
                    >
                      {cat.Name}
                    </span>
                  ))}
                </div>
              )}
              
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {Title}
              </h1>
              
              {formattedDate && (
                <div className="text-gray-500">
                  Published on {formattedDate}
                </div>
              )}
            </div>

            {tagData && tagData.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {tagData.map((tagItem) => (
                  <span
                    key={tagItem.id}
                    className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded"
                  >
                    #{tagItem.Name}
                  </span>
                ))}
              </div>
            )}

            <div 
              className="prose prose-lg max-w-none text-gray-700"
              dangerouslySetInnerHTML={{ __html: renderContent(Content) }}
            />

            <div className="mt-12 pt-8 border-t">
              <Link 
                href="/"
                className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
              >
                ← Back to all posts
              </Link>
            </div>
          </div>
        </div>
      </article>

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
