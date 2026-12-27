import axios from '../lib/axios';
import type { TourPackage, TourPackageListResponse } from '../types';

class TourService {
  async getTours(): Promise<TourPackage[]> {
    try {
      const response = await axios.get<{ success: boolean; data: TourPackageListResponse }>('/tour-packages');
      // Backend returns { success, data: { packages: [], pagination: {} } }
      return response.data.data?.packages || [];
    } catch (error) {
      console.error('Error fetching tours:', error);
      return [];
    }
  }

  async getTourById(id: string): Promise<TourPackage | null> {
    try {
      const response = await axios.get<{ success: boolean; data: TourPackage }>(`/tour-packages/${id}`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching tour:', error);
      return null;
    }
  }

  async createTour(data: Partial<TourPackage>): Promise<TourPackage> {
    const token = localStorage.getItem('accessToken');
    const response = await axios.post<{ success: boolean; data: TourPackage }>('/tour-packages', data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data.data;
  }

  async updateTour(id: string, data: Partial<TourPackage>): Promise<TourPackage> {
    const token = localStorage.getItem('accessToken');
    const response = await axios.put<{ success: boolean; data: TourPackage }>(`/tour-packages/${id}`, data, {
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

  async getFeaturedTours(): Promise<TourPackage[]> {
    try {
      // Backend doesn't have featured flag yet, return first few
      const response = await axios.get<{ success: boolean; data: TourPackageListResponse }>('/tour-packages?limit=6');
      return response.data.data?.packages || [];
    } catch (error) {
      console.error('Error fetching featured tours:', error);
      return [];
    }
  }

  async getToursByDestination(destination: string): Promise<TourPackage[]> {
    try {
      // Backend uses 'destination' param
      const response = await axios.get<{ success: boolean; data: TourPackageListResponse }>(`/tour-packages?destination=${destination}`);
      return response.data.data?.packages || [];
    } catch (error) {
      console.error('Error fetching tours by destination:', error);
      return [];
    }
  }
}

export default new TourService();
