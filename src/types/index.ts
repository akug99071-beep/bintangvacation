import { Request } from 'express';
import { UserRole } from '@prisma/client';

// Extend Express Request type for authenticated requests
export interface AuthRequest extends Request {
    user?: {
        userId: string;
        id: string; // Alias for userId
        email: string;
        role: UserRole;
    };
}

// API Response types
export interface ApiResponse<T = any> {
    success: boolean;
    message?: string;
    data?: T;
    error?: string;
    errors?: Record<string, string>;
}

export interface PaginatedResponse<T = any> {
    success: boolean;
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

// Common enums
export enum UserRole {
    TRAVELER = 'traveler',
    ADMIN = 'admin',
}

export enum BookingType {
    TOUR_PACKAGE = 'tour_package',
    TRANSPORT = 'transport',
}

export enum BookingStatus {
    PENDING_PAYMENT = 'pending_payment',
    CONFIRMED = 'confirmed',
    COMPLETED = 'completed',
    CANCELLED = 'cancelled',
}

export enum PaymentStatus {
    UNPAID = 'unpaid',
    PAID = 'paid',
    REFUNDED = 'refunded',
}

export enum PaymentMethod {
    BANK_TRANSFER = 'bank_transfer',
    CREDIT_CARD = 'credit_card',
    E_WALLET = 'e_wallet',
}

export enum TransactionStatus {
    PENDING = 'pending',
    PROCESSING = 'processing',
    SUCCESS = 'success',
    FAILED = 'failed',
    CANCELLED = 'cancelled',
}

export enum VehicleType {
    CAR_WITH_DRIVER = 'car_with_driver',
    CAR_WITHOUT_DRIVER = 'car_without_driver',
    AIRPORT_TRANSFER = 'airport_transfer',
    TOURIST_BUS = 'tourist_bus',
}

export enum PricingModel {
    DAILY = 'daily',
    HOURLY = 'hourly',
    FIXED = 'fixed',
}

export enum TransportStatus {
    AVAILABLE = 'available',
    UNAVAILABLE = 'unavailable',
}

export enum PackageStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
}

export enum FacilityType {
    HOTEL = 'hotel',
    ATTRACTION_TICKET = 'attraction_ticket',
    MEAL = 'meal',
    TOUR_GUIDE = 'tour_guide',
    INSURANCE = 'insurance',
    OTHER = 'other',
}

export enum ActivityCategory {
    ATTRACTION = 'attraction',
    RESTAURANT = 'restaurant',
    SHOPPING = 'shopping',
    OUTDOOR_ACTIVITY = 'outdoor_activity',
    CULTURAL_EXPERIENCE = 'cultural_experience',
}

export enum ActivityStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    PENDING_REVIEW = 'pending_review',
}
