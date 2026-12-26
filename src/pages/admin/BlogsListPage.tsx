import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import blogService from '../../services/blog.service';
import type { Blog } from '../../types';

export default function BlogsListPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'draft'>('all');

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

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus blog ini?')) return;

    try {
      await blogService.deleteBlog(id);
      setBlogs(blogs.filter(b => b.id !== id));
      alert('Blog berhasil dihapus!');
    } catch (error) {
      console.error('Error deleting blog:', error);
      alert('Gagal menghapus blog');
    }
  };

  const handleTogglePublish = async (blog: Blog) => {
    try {
      await blogService.updateBlog(blog.id, {
        isPublished: !blog.isPublished,
      });
      setBlogs(blogs.map(b => 
        b.id === blog.id 
          ? { ...b, isPublished: !b.isPublished, publishedAt: !b.isPublished ? new Date().toISOString() : undefined } 
          : b
      ));
      alert(`Blog berhasil ${!blog.isPublished ? 'dipublish' : 'di-unpublish'}!`);
    } catch (error) {
      console.error('Error toggling publish:', error);
      alert('Gagal mengubah status publish');
    }
  };

  const formatDate = (date?: string) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const filteredBlogs = filterStatus === 'all'
    ? blogs
    : filterStatus === 'published'
    ? blogs.filter(b => b.isPublished)
    : blogs.filter(b => !b.isPublished);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-headline text-4xl font-bold mb-2" style={{ color: '#0F224A' }}>
            Blog Posts
          </h1>
          <p className="text-body-lg" style={{ color: '#45464E' }}>
            Kelola semua artikel blog
          </p>
        </div>
        <Link to="/admin/blogs/generate" className="btn-gold inline-flex items-center gap-2 px-6 py-3">
          <span className="material-symbols-outlined">auto_awesome</span>
          Generate with AI
        </Link>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3">
        {(['all', 'published', 'draft'] as const).map(status => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-5 py-2 rounded-full font-semibold transition-colors ${
              filterStatus === status ? 'text-white' : ''
            }`}
            style={
              filterStatus === status
                ? { backgroundColor: '#0F224A' }
                : { backgroundColor: '#EFEDF1', color: '#1B1B1E' }
            }
          >
            {status === 'all' ? 'All' : status === 'published' ? 'Published' : 'Draft'}
          </button>
        ))}
      </div>

      {/* Blogs Table */}
      {loading ? (
        <div className="text-center py-12">
          <p className="text-body-lg" style={{ color: '#45464E' }}>Memuat blogs...</p>
        </div>
      ) : filteredBlogs.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <span className="material-symbols-outlined text-6xl mb-4" style={{ color: '#C5C6D0' }}>
              article
            </span>
            <p className="text-body-lg mb-2" style={{ color: '#45464E' }}>Belum ada blog</p>
            <p className="text-body-sm mb-6" style={{ color: '#75767E' }}>
              Mulai generate blog dengan AI atau buat manual
            </p>
            <Link to="/admin/blogs/generate" className="btn-primary inline-flex items-center gap-2">
              <span className="material-symbols-outlined">auto_awesome</span>
              Generate Blog
            </Link>
          </div>
        </Card>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '2px solid #C5C6D0' }}>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Title</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>City</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Author</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Published</th>
                  <th className="text-left py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Status</th>
                  <th className="text-right py-4 px-4 font-semibold" style={{ color: '#1B1B1E' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBlogs.map((blog) => (
                  <tr key={blog.id} style={{ borderBottom: '1px solid #EFEDF1' }}>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-semibold" style={{ color: '#1B1B1E' }}>{blog.title}</p>
                        <p className="text-sm line-clamp-1" style={{ color: '#45464E' }}>{blog.excerpt}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4" style={{ color: '#45464E' }}>{blog.city || '-'}</td>
                    <td className="py-4 px-4" style={{ color: '#45464E' }}>{blog.author}</td>
                    <td className="py-4 px-4" style={{ color: '#45464E' }}>{formatDate(blog.publishedAt)}</td>
                    <td className="py-4 px-4">
                      {blog.isPublished ? (
                        <Badge variant="success">
                          <span className="material-symbols-outlined text-sm mr-1">check_circle</span>
                          Published
                        </Badge>
                      ) : (
                        <Badge variant="default">
                          <span className="material-symbols-outlined text-sm mr-1">draft</span>
                          Draft
                        </Badge>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        {blog.slug && (
                          <Link
                            to={`/blog/${blog.slug}`}
                            target="_blank"
                            className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                            title="View"
                          >
                            <span className="material-symbols-outlined" style={{ color: '#0F224A' }}>visibility</span>
                          </Link>
                        )}
                        <button
                          onClick={() => handleTogglePublish(blog)}
                          className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                          title={blog.isPublished ? 'Unpublish' : 'Publish'}
                        >
                          <span className="material-symbols-outlined" style={{ color: blog.isPublished ? '#795900' : '#0F9966' }}>
                            {blog.isPublished ? 'unpublished' : 'publish'}
                          </span>
                        </button>
                        <button
                          onClick={() => handleDelete(blog.id)}
                          className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                          title="Delete"
                        >
                          <span className="material-symbols-outlined" style={{ color: '#BA1A1A' }}>delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
