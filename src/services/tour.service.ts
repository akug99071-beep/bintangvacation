import axios from '../lib/axios';
import type { Tour } from '../types';

class TourService {
  async getTours(): Promise<Tour[]> {
    try {
      const response = await axios.get('/tour-packages');
      // Backend returns { success, data: { packages: [], pagination: {} } }
      return response.data.data?.packages || response.data.data || [];
    } catch (error) {
      console.error('Error fetching tours:', error);
      return [];
    }
  }

  async getTourById(id: string): Promise<Tour | null> {
    try {
      const response = await axios.get(`/tour-packages/${id}`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching tour:', error);
      return null;
    }
  }

  async createTour(data: Partial<Tour>): Promise<Tour> {
    const token = localStorage.getItem('accessToken');
    const response = await axios.post('/tour-packages', data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data;
  }

  async updateTour(id: string, data: Partial<Tour>): Promise<Tour> {
    const token = localStorage.getItem('accessToken');
    const response = await axios.put(`/tour-packages/${id}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data;
  }

  async deleteTour(id: string): Promise<void> {
    const token = localStorage.getItem('accessToken');
    await axios.delete(`/tour-packages/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async getFeaturedTours(): Promise<Tour[]> {
    try {
      // Backend doesn't have featured flag yet, return first few
      const response = await axios.get('/tour-packages?limit=6');
      return response.data.data?.packages || response.data.data || [];
    } catch (error) {
      console.error('Error fetching featured tours:', error);
      return [];
    }
  }

  async getToursByCity(city: string): Promise<Tour[]> {
    try {
      // Backend uses 'destination' param, not 'city'
      const response = await axios.get(`/tour-packages?destination=${city}`);
      return response.data.data?.packages || response.data.data || [];
    } catch (error) {
      console.error('Error fetching tours by city:', error);
      return [];
    }
  }
}

export default new TourService();
