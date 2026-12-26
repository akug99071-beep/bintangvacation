import axios from '../lib/axios';
import type { FAQ } from '../types';

class FAQService {
  async getFAQs(): Promise<FAQ[]> {
    try {
      const response = await axios.get('/faqs');
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching FAQs:', error);
      return [];
    }
  }

  async getFAQsByCategory(category: string): Promise<FAQ[]> {
    try {
      if (category === 'all') {
        return this.getFAQs();
      }
      const response = await axios.get(`/faqs?category=${category}`);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching FAQs by category:', error);
      return [];
    }
  }

  async getFAQById(id: string): Promise<FAQ | null> {
    try {
      const response = await axios.get(`/faqs/${id}`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching FAQ:', error);
      return null;
    }
  }
}

export default new FAQService();
