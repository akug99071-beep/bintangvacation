import prisma from '../config/database';
import { NotFoundError, ValidationError } from '../middleware/errorHandler';
import { BookingStatus, PaymentStatus, PaymentMethod, TransactionStatus } from '@prisma/client';
import logger from '../utils/logger';

interface InitiatePaymentInput {
    bookingId: string;
    paymentMethod: PaymentMethod;
}

interface PaymentCallbackData {
    transactionId?: string;
    bookingReference: string;
    status: 'success' | 'failed';
    amount: number;
    gatewayReference: string;
    gatewayResponse?: any;
}

export class PaymentService {
    // Initiate payment
    async initiatePayment(input: InitiatePaymentInput) {
        const { bookingId, paymentMethod } = input;

        // Get booking
        const booking = await prisma.booking.findUnique({
            where: { id: bookingId },
            include: {
                user: {
                    select: {
                        email: true,
                        fullName: true,
                    },
                },
            },
        });

        if (!booking) {
            throw new NotFoundError('Booking not found');
        }

        // Verify booking status
        if (booking.status !== BookingStatus.pending_payment) {
            throw new ValidationError('Booking is not in pending payment status');
        }

        // Create payment transaction record
        const transaction = await prisma.paymentTransaction.create({
            data: {
                bookingId: booking.id,
                paymentMethod,
                amount: booking.totalPrice,
                status: TransactionStatus.pending,
            },
        });

        // Call payment gateway API (mock implementation for now)
        const gatewayResponse = await this.callPaymentGateway({
            transactionId: transaction.id,
            amount: booking.totalPrice.toNumber(),
            currency: 'IDR',
            paymentMethod,
            customerEmail: booking.contactEmail,
            customerName: booking.user.fullName,
            bookingReference: booking.bookingReference,
        });

        // Update transaction with gateway reference
        await prisma.paymentTransaction.update({
            where: { id: transaction.id },
            data: {
                gatewayReference: gatewayResponse.reference,
                gatewayResponse: gatewayResponse as any,
                status: TransactionStatus.processing,
            },
        });

        return {
            transactionId: transaction.id,
            paymentUrl: gatewayResponse.paymentUrl,
            expiresAt: gatewayResponse.expiresAt,
        };
    }

    // Handle payment callback from gateway
    async handlePaymentCallback(data: PaymentCallbackData) {
        const { bookingReference, status, amount, gatewayReference, gatewayResponse } = data;

        logger.info('Payment callback received', { bookingReference, status });

        // Find booking
        const booking = await prisma.booking.findUnique({
            where: { bookingReference },
            include: {
                package: {
                    select: {
                        title: true,
                        destination: true,
                    },
                },
            },
        });

        if (!booking) {
            throw new NotFoundError('Booking not found');
        }

        // Find transaction by gateway reference
        const transaction = await prisma.paymentTransaction.findFirst({
            where: {
                bookingId: booking.id,
                gatewayReference,
            },
        });

        if (!transaction) {
            throw new NotFoundError('Transaction not found');
        }

        // Verify amount matches
        const bookingAmount = booking.totalPrice.toNumber();
        if (Math.abs(bookingAmount - amount) > 0.01) {
            logger.error('Payment amount mismatch', {
                expected: bookingAmount,
                received: amount,
            });
            throw new ValidationError('Payment amount mismatch');
        }

        // Update transaction
        await prisma.paymentTransaction.update({
            where: { id: transaction.id },
            data: {
                status: status === 'success' ? TransactionStatus.success : TransactionStatus.failed,
                gatewayResponse: gatewayResponse || null,
                processedAt: new Date(),
            },
        });

        if (status === 'success') {
            // Update booking status
            await prisma.booking.update({
                where: { id: booking.id },
                data: {
                    status: BookingStatus.confirmed,
                    paymentStatus: PaymentStatus.paid,
                },
            });

            // Generate and send e-ticket (async, don't block callback response)
            this.generateAndSendETicket(booking.id).catch((error) => {
                logger.error('Failed to generate e-ticket', { bookingId: booking.id, error });
            });

            logger.info('Payment successful, booking confirmed', {
                bookingId: booking.id,
                bookingReference: booking.bookingReference,
            });
        } else {
            // Keep booking in pending_payment, allow retry
            logger.warn('Payment failed', {
                bookingId: booking.id,
                bookingReference: booking.bookingReference,
            });
        }

        return {
            success: status === 'success',
            bookingReference: booking.bookingReference,
            message: status === 'success' ? 'Payment successful' : 'Payment failed',
        };
    }

    // Generate and send e-ticket
    private async generateAndSendETicket(bookingId: string) {
        logger.info('Generating e-ticket', { bookingId });

        const booking = await prisma.booking.findUnique({
            where: { id: bookingId },
            include: {
                package: true,
                transport: true,
                user: true,
            },
        });

        if (!booking) {
            throw new NotFoundError('Booking not found');
        }

        // Generate e-ticket PDF (mock implementation)
        // TODO: Task 14 - Actual PDF generation
        const pdfUrl = await this.generateETicketPDF(booking);

        // Create e-ticket record
        const eTicket = await prisma.eTicket.create({
            data: {
                bookingId: booking.id,
                pdfUrl,
            },
        });

        // Send email with e-ticket
        // TODO: Task 15 - Actual email sending
        await this.sendETicketEmail(booking, pdfUrl);

        // Update sent timestamp
        await prisma.eTicket.update({
            where: { id: eTicket.id },
            data: {
                sentAt: new Date(),
            },
        });

        logger.info('E-ticket generated and sent', { bookingId, eTicketId: eTicket.id });
    }

    // Mock payment gateway call
    private async callPaymentGateway(params: {
        transactionId: string;
        amount: number;
        currency: string;
        paymentMethod: PaymentMethod;
        customerEmail: string;
        customerName: string;
        bookingReference: string;
    }): Promise<{
        reference: string;
        paymentUrl: string;
        expiresAt: Date;
    }> {
        // In production, this would call actual payment gateway API
        // For now, return mock data for testing

        const mockReference = `MOCK-${params.transactionId.substring(0, 8)}`;
        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + 24); // 24 hours validity

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 100));

        logger.info('Payment gateway called (mock)', {
            transactionId: params.transactionId,
            amount: params.amount,
            paymentMethod: params.paymentMethod,
        });

        return {
            reference: mockReference,
            paymentUrl: `${process.env.APP_URL}/mock-payment/${params.transactionId}`,
            expiresAt,
        };
    }

    // Mock e-ticket PDF generation
    private async generateETicketPDF(booking: any): Promise<string> {
        // TODO: Task 14 - Implement actual PDF generation
        // For now, return mock URL

        const filename = `eticket-${booking.bookingReference}.pdf`;
        const mockPdfUrl = `${process.env.APP_URL}/files/etickets/${filename}`;

        logger.info('E-ticket PDF generated (mock)', {
            bookingId: booking.id,
            pdfUrl: mockPdfUrl,
        });

        return mockPdfUrl;
    }

    // Mock email sending
    private async sendETicketEmail(booking: any, pdfUrl: string): Promise<void> {
        // TODO: Task 15 - Implement actual email sending
        // For now, just log

        logger.info('E-ticket email sent (mock)', {
            to: booking.contactEmail,
            bookingReference: booking.bookingReference,
            pdfUrl,
        });

        // Simulate email delay
        await new Promise((resolve) => setTimeout(resolve, 50));
    }

    // Get payment transaction by booking ID
    async getPaymentTransactions(bookingId: string) {
        const transactions = await prisma.paymentTransaction.findMany({
            where: { bookingId },
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                paymentMethod: true,
                amount: true,
                status: true,
                gatewayReference: true,
                processedAt: true,
                createdAt: true,
            },
        });

        return transactions.map((tx) => ({
            ...tx,
            amount: tx.amount.toNumber(),
        }));
    }
}

export default new PaymentService();
