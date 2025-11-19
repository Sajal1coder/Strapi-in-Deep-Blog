const API_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export async function getBlogPosts() {
  const res = await fetch(`${API_URL}/api/blog-posts?populate=*`);
  
  if (!res.ok) {
    throw new Error('Failed to fetch blog posts');
  }
  
  return res.json();
}

export async function getBlogPost(slug) {
  const res = await fetch(`${API_URL}/api/blog-posts?filters[slug][$eq]=${slug}&populate=*`);
  
  if (!res.ok) {
    throw new Error('Failed to fetch blog post');
  }
  
  const response = await res.json();
  return { data: response.data[0] };
}

export async function getCategory(slug) {
  const res = await fetch(`${API_URL}/api/categories?filters[slug][$eq]=${slug}&populate=*`);
  
  if (!res.ok) {
    throw new Error('Failed to fetch category');
  }
  
  const response = await res.json();
  return { data: response.data[0] };
}

export async function getCategories() {
  const res = await fetch(`${API_URL}/api/categories?populate=*`);
  
  if (!res.ok) {
    throw new Error('Failed to fetch categories');
  }
  
  return res.json();
}

export async function getTags() {
  const res = await fetch(`${API_URL}/api/tags?populate=*`);
  
  if (!res.ok) {
    throw new Error('Failed to fetch tags');
  }
  
  return res.json();
}
