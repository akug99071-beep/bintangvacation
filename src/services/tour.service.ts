import axios from '../lib/axios';
import type { Tour } from '../types';

class TourService {
  async getTours(): Promise<Tour[]> {
    try {
      const response = await axios.get('/tours');
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching tours:', error);
      return [];
    }
  }

  async getTourById(id: string): Promise<Tour | null> {
    try {
      const response = await axios.get(`/tours/${id}`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching tour:', error);
      return null;
    }
  }

  async createTour(data: Partial<Tour>): Promise<Tour> {
    const token = localStorage.getItem('accessToken');
    const response = await axios.post('/tours', data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data;
  }

  async updateTour(id: string, data: Partial<Tour>): Promise<Tour> {
    const token = localStorage.getItem('accessToken');
    const response = await axios.put(`/tours/${id}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data;
  }

  async deleteTour(id: string): Promise<void> {
    const token = localStorage.getItem('accessToken');
    await axios.delete(`/tours/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  async getFeaturedTours(): Promise<Tour[]> {
    try {
      const response = await axios.get('/tours?featured=true');
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching featured tours:', error);
      return [];
    }
  }

  async getToursByCity(city: string): Promise<Tour[]> {
    try {
      const response = await axios.get(`/tours?city=${city}`);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching tours by city:', error);
      return [];
    }
  }
}

export default new TourService();
