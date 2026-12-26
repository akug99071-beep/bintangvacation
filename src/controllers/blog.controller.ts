import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import openaiService from '../services/openai.service';

const prisma = new PrismaClient();

export class BlogController {
    // GET /api/blogs - Get all blogs
    async getBlogs(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { published } = req.query;

            const blogs = await prisma.blog.findMany({
                where: published === 'true' ? { isPublished: true } : undefined,
                orderBy: { createdAt: 'desc' },
            });

            res.json({
                success: true,
                data: blogs,
            });
        } catch (error) {
            next(error);
        }
    }

    // GET /api/blogs/:slug - Get blog by slug
    async getBlogBySlug(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { slug } = req.params;

            const blog = await prisma.blog.findUnique({
                where: { slug },
            });

            if (!blog) {
                res.status(404).json({
                    success: false,
                    message: 'Blog not found',
                });
                return;
            }

            res.json({
                success: true,
                data: blog,
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/blogs - Create blog
    async createBlog(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { title, excerpt, content, image, city, author, readTime, isPublished } = req.body;

            // Generate slug from title
            const slug = title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '');

            const blog = await prisma.blog.create({
                data: {
                    title,
                    slug,
                    excerpt,
                    content,
                    image,
                    city,
                    author: author || 'Admin',
                    readTime: readTime || 5,
                    isPublished: isPublished || false,
                    publishedAt: isPublished ? new Date() : null,
                },
            });

            res.status(201).json({
                success: true,
                message: 'Blog created successfully',
                data: blog,
            });
        } catch (error) {
            next(error);
        }
    }

    // PUT /api/blogs/:id - Update blog
    async updateBlog(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { id } = req.params;
            const { title, excerpt, content, image, city, author, readTime, isPublished } = req.body;

            // Generate new slug if title changed
            let slug;
            if (title) {
                slug = title
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/(^-|-$)/g, '');
            }

            const blog = await prisma.blog.update({
                where: { id },
                data: {
                    ...(title && { title, slug }),
                    ...(excerpt && { excerpt }),
                    ...(content && { content }),
                    ...(image !== undefined && { image }),
                    ...(city !== undefined && { city }),
                    ...(author && { author }),
                    ...(readTime && { readTime }),
                    ...(isPublished !== undefined && {
                        isPublished,
                        publishedAt: isPublished ? new Date() : null,
                    }),
                },
            });

            res.json({
                success: true,
                message: 'Blog updated successfully',
                data: blog,
            });
        } catch (error) {
            next(error);
        }
    }

    // DELETE /api/blogs/:id - Delete blog
    async deleteBlog(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { id } = req.params;

            await prisma.blog.delete({
                where: { id },
            });

            res.json({
                success: true,
                message: 'Blog deleted successfully',
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/blogs/generate - Generate blog with AI
    async generateBlog(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { destination, tone, topics, length } = req.body;

            // Check if OpenAI is available
            const isAvailable = await openaiService.isAvailable();

            if (!isAvailable) {
                // Fallback to mock content if no API key
                const mockBlog = {
                    title: `Panduan Lengkap Wisata ${destination}: Destinasi, Kuliner, dan Tips Perjalanan`,
                    excerpt: `Jelajahi keindahan ${destination} dengan panduan lengkap ini. Temukan tempat wisata terbaik, kuliner lokal yang wajib dicoba, dan tips praktis untuk perjalanan yang tak terlupakan.`,
                    content: generateMockContent(destination, topics),
                    keywords: ['wisata', destination.toLowerCase(), 'travel', 'indonesia', 'liburan'],
                    readTime: length === 'short' ? 3 : length === 'medium' ? 5 : 8,
                };

                res.json({
                    success: true,
                    data: mockBlog,
                    message: 'Using mock content (OpenAI API key not configured)',
                });
                return;
            }

            // Generate with OpenAI
            const blogContent = await openaiService.generateBlogContent({
                destination,
                tone,
                topics,
                length,
            });

            // Calculate read time (average reading speed: 200 words/minute)
            const wordCount = blogContent.content.split(/\s+/).length;
            const readTime = Math.ceil(wordCount / 200);

            res.json({
                success: true,
                data: {
                    ...blogContent,
                    readTime,
                },
            });
        } catch (error) {
            next(error);
        }
    }
}

function generateMockContent(destination: string, _topics: string[]): string {
    return `
# Menjelajahi Keindahan ${destination}

${destination} adalah salah satu destinasi wisata favorit di Indonesia yang menawarkan berbagai pengalaman menarik. Dari keindahan alam hingga kekayaan budaya, kota ini memiliki segala yang Anda butuhkan untuk liburan yang sempurna.

## Destinasi Wisata Populer

Berikut adalah beberapa tempat wisata yang wajib Anda kunjungi saat berada di ${destination}:

### 1. [Landmark Utama]
Landmark ikonik ini merupakan simbol dari ${destination}. Dengan arsitektur yang memukau dan pemandangan yang indah, tempat ini menjadi spot foto favorit wisatawan.

### 2. [Kawasan Wisata Alam]
Nikmati keindahan alam ${destination} di kawasan wisata alam yang menawarkan udara segar dan pemandangan yang menenangkan.

## Kuliner Khas yang Wajib Dicoba

${destination} terkenal dengan kuliner khasnya yang lezat dan unik:

- **Makanan Tradisional**: Cicipi hidangan autentik yang telah diwariskan turun-temurun
- **Street Food**: Jajanan kaki lima yang murah meriah tapi nikmat
- **Restoran Modern**: Fusion cuisine yang menggabungkan cita rasa tradisional dan modern

## Tips Perjalanan

Berikut beberapa tips untuk memaksimalkan perjalanan Anda ke ${destination}:

1. **Waktu Terbaik Berkunjung**: Hindari musim hujan dan pilih weekday untuk menghindari keramaian
2. **Transportasi**: Gunakan transportasi umum atau sewa kendaraan untuk kemudahan mobilitas
3. **Akomodasi**: Pesan hotel di area strategis dekat dengan objek wisata utama
4. **Budget**: Siapkan budget sekitar Rp 500.000 - 1.000.000 per hari untuk wisata nyaman

## Kesimpulan

${destination} adalah destinasi yang sempurna untuk berbagai jenis wisatawan. Dengan persiapan yang matang dan panduan ini, perjalanan Anda pasti akan menjadi pengalaman yang tak terlupakan!

**Siap menjelajahi ${destination}?** Hubungi Bintang Vacation untuk paket tour yang sesuai dengan kebutuhan Anda!
`.trim();
}

export default new BlogController();
