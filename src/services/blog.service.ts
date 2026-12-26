import axios from '../lib/axios';
import type { Blog } from '../types';

interface GenerateBlogRequest {
  destination: string;
  tone: string;
  topics: string[];
  length: string;
}

class BlogService {
  async getBlogs(): Promise<Blog[]> {
    const response = await axios.get('/blogs?published=true');
    return response.data.data;
  }

  async getBlogBySlug(slug: string): Promise<Blog | null> {
    try {
      const response = await axios.get(`/blogs/${slug}`);
      return response.data.data;
    } catch (error) {
      return null;
    }
  }

  async createBlog(data: Partial<Blog>): Promise<Blog> {
    const token = localStorage.getItem('accessToken');
    const response = await axios.post('/blogs', data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data;
  }

  async updateBlog(id: string, data: Partial<Blog>): Promise<Blog> {
    const token = localStorage.getItem('accessToken');
    const response = await axios.put(`/blogs/${id}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data;
  }

  async deleteBlog(id: string): Promise<void> {
    const token = localStorage.getItem('accessToken');
    await axios.delete(`/blogs/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async generateBlog(data: GenerateBlogRequest): Promise<any> {
    const token = localStorage.getItem('accessToken');
    const response = await axios.post('/blogs/generate', data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data;
  }
}

export default new BlogService();
