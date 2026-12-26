import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import blogService from '../services/blog.service';
import type { Blog } from '../types';

export default function BlogListPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    try {
      const data = await blogService.getBlogs();
      setBlogs(data);
    } catch (error) {
      console.error('Error loading blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Header */}
      <section className="bg-primary text-on-primary py-16">
        <div className="container-custom text-center">
          <h1 className="text-headline-lg-mobile md:text-headline-lg font-headline mb-4">
            📝 Blog & Panduan Wisata
          </h1>
          <p className="text-body-lg text-on-primary-container max-w-2xl mx-auto">
            Tips perjalanan, rekomendasi destinasi, dan panduan lengkap wisata di Java
          </p>
        </div>
      </section>

      {/* Blog List */}
      <section className="py-section flex-grow">
        <div className="container-custom">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-body-lg" style={{ color: '#45464E' }}>Memuat artikel...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map(blog => (
                <Link key={blog.id} to={`/blog/${blog.slug}`}>
                  <Card interactive className="h-full overflow-hidden p-0">
                    <div className="h-48 overflow-hidden" style={{ backgroundColor: '#EFEDF1' }}>
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-full h-full object-cover transition-transform hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      {blog.city && (
                        <div className="mb-3">
                          <Badge variant="secondary">
                            <span className="material-symbols-outlined text-sm mr-1">location_on</span>
                            {blog.city}
                          </Badge>
                        </div>
                      )}
                      <h3 className="font-headline text-xl font-semibold mb-3 line-clamp-2" style={{ color: '#1B1B1E' }}>
                        {blog.title}
                      </h3>
                      <p className="text-body-md mb-4 line-clamp-3" style={{ color: '#45464E' }}>
                        {blog.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-4 text-body-sm" style={{ borderTop: '1px solid #C5C6D0', color: '#45464E' }}>
                        <span className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">schedule</span>
                          {blog.readTime} menit
                        </span>
                        <span>{blog.publishedAt ? formatDate(blog.publishedAt) : 'Draft'}</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
