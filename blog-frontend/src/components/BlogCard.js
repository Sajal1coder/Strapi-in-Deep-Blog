import Image from 'next/image';
import Link from 'next/link';

export default function BlogCard({ post }) {
  const { Title, slug, Excerpt, FeaturedImages, category, tag, publishDate } = post;
  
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
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {imageUrl && (
        <div className="relative h-48 w-full">
          <Image
            src={imageUrl}
            alt={Title}
            fill
            className="object-cover"
          />
        </div>
      )}
      
      <div className="p-6">
        {category?.data && category.data.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {category.data.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.attributes.slug}`}
                className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full hover:bg-blue-200 transition-colors"
              >
                {category.attributes.name}
              </Link>
            ))}
          </div>
        )}
        
        {tag?.data && tag.data.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {tag.data.map((tag) => (
              <Link
                key={tag.id}
                href={`/tags/${tag.attributes.slug}`}
                className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full hover:bg-green-200 transition-colors"
              >
                #{tag.attributes.Name}
              </Link>
            ))}
          </div>
        )}
        
        <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          <Link 
            href={`/blog/${slug}`}
            className="hover:text-blue-600 transition-colors"
          >
            {Title}
          </Link>
        </h2>
        
        {Excerpt && (
          <p className="text-gray-600 mb-4 line-clamp-3">{Excerpt}</p>
        )}
        
        {formattedDate && (
          <div className="text-sm text-gray-500">
            {formattedDate}
          </div>
        )}
      </div>
    </div>
  );
}
