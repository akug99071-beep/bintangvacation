import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Badge from '../components/ui/Badge';
import blogService from '../services/blog.service';
import type { Blog } from '../types';

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      loadBlog(slug);
    }
  }, [slug]);

  const loadBlog = async (blogSlug: string) => {
    try {
      const data = await blogService.getBlogBySlug(blogSlug);
      setBlog(data);
    } catch (error) {
      console.error('Error loading blog:', error);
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

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FBF8FD' }}>
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <p className="text-base" style={{ color: '#45464E' }}>Memuat artikel...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FBF8FD' }}>
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <p className="text-base mb-4" style={{ color: '#45464E' }}>Artikel tidak ditemukan</p>
            <Link to="/blog" className="btn-primary inline-block">
              Kembali ke Blog
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FBF8FD' }}>
      <Navbar />

      {/* Hero Image */}
      <div className="h-80 md:h-96 overflow-hidden" style={{ backgroundColor: '#EFEDF1' }}>
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <section className="py-16">
        <div className="container-custom max-w-4xl">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            {blog.city && (
              <Badge variant="secondary">
                <span className="material-symbols-outlined text-sm mr-1">location_on</span>
                {blog.city}
              </Badge>
            )}
            <Badge variant="default">
              <span className="material-symbols-outlined text-sm mr-1">schedule</span>
              {blog.readTime} menit baca
            </Badge>
            <span className="text-sm flex items-center gap-1" style={{ color: '#45464E' }}>
              <span className="material-symbols-outlined text-sm">calendar_today</span>
              {blog.publishedAt ? formatDate(blog.publishedAt) : 'Draft'}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4" style={{ color: '#0F224A' }}>
            {blog.title}
          </h1>

          {/* Author */}
          <div className="flex items-center gap-3 mb-8 pb-8" style={{ borderBottom: '1px solid #C5C6D0' }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#DADFF5' }}>
              <span className="material-symbols-outlined text-3xl" style={{ color: '#0F224A' }}>person</span>
            </div>
            <div>
              <p className="font-semibold" style={{ color: '#1B1B1E' }}>{blog.author}</p>
              <p className="text-sm" style={{ color: '#45464E' }}>Travel Writer</p>
            </div>
          </div>

          {/* Excerpt */}
          <div className="text-xl leading-relaxed mb-8 p-6 rounded-lg" style={{ backgroundColor: '#F5F3F7', color: '#1B1B1E' }}>
            {blog.excerpt}
          </div>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none"
            style={{ color: '#1B1B1E' }}
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* CTA */}
          <div className="mt-12 p-8 rounded-lg text-center" style={{ backgroundColor: '#FFDF9F' }}>
            <h3 className="font-headline text-2xl font-bold mb-3" style={{ color: '#0F224A' }}>
              Siap Menjelajahi {blog.city ? blog.city : 'Indonesia'}?
            </h3>
            <p className="mb-6" style={{ color: '#261A00' }}>
              Lihat paket tour kami dan wujudkan perjalanan impian Anda
            </p>
            <Link to="/tours" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
              <span className="material-symbols-outlined">confirmation_number</span>
              Lihat Paket Tour
            </Link>
          </div>

          {/* Back to Blog */}
          <div className="mt-8 text-center">
            <Link to="/blog" className="font-semibold hover:underline" style={{ color: '#795900' }}>
              ← Kembali ke Blog
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
