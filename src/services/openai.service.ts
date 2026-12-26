import OpenAI from 'openai';
import { env } from '../config/env';

// OpenAI client is optional and created lazily so the app can start
// without OPENAI_API_KEY configured.
let openaiClient: OpenAI | null = null;

export class OpenAINotConfiguredError extends Error {
    statusCode = 503;

    constructor() {
        super('Fitur AI belum dikonfigurasi. OPENAI_API_KEY belum diatur.');
        this.name = 'OpenAINotConfiguredError';
    }
}

function getOpenAIClient(): OpenAI {
    if (!env.OPENAI_API_KEY) {
        throw new OpenAINotConfiguredError();
    }
    if (!openaiClient) {
        openaiClient = new OpenAI({
            apiKey: env.OPENAI_API_KEY,
        });
    }
    return openaiClient;
}

interface GenerateBlogParams {
    destination: string;
    tone: string;
    topics: string[];
    length: 'short' | 'medium' | 'long';
}

interface GeneratedBlogContent {
    title: string;
    excerpt: string;
    content: string;
    keywords: string[];
}

export class OpenAIService {
    async generateBlogContent(params: GenerateBlogParams): Promise<GeneratedBlogContent> {
        const { destination, tone, topics, length } = params;

        // Determine word count based on length
        const wordCount = length === 'short' ? '400-600' : length === 'medium' ? '700-1000' : '1200-1500';

        // Build topics string
        const topicsStr = topics.length > 0 ? topics.join(', ') : 'tempat wisata, kuliner, tips perjalanan';

        // Create prompt for GPT
        const prompt = `
Tulis sebuah artikel blog lengkap tentang wisata ${destination} dengan detail sebagai berikut:

**Tone**: ${tone}
**Topik yang dibahas**: ${topicsStr}
**Panjang**: ${wordCount} kata
**Bahasa**: Indonesia

Format artikel dalam JSON dengan struktur:
{
  "title": "Judul artikel yang menarik dan SEO-friendly (maksimal 60 karakter)",
  "excerpt": "Ringkasan artikel dalam 2-3 kalimat (maksimal 160 karakter)",
  "content": "Konten artikel lengkap dalam format markdown dengan heading (## dan ###), bullet points, dan paragraf yang terstruktur",
  "keywords": ["array", "5-7", "keyword", "untuk", "SEO"]
}

**Panduan Konten:**
1. Mulai dengan intro yang engaging tentang ${destination}
2. Bahas topik-topik: ${topicsStr}
3. Sertakan tips praktis dan rekomendasi
4. Gunakan subheading untuk struktur yang jelas
5. Akhiri dengan call-to-action untuk booking dengan Bintang Vacation
6. Tone harus ${tone} dan natural
7. Fokus pada value untuk pembaca yang ingin berwisata ke ${destination}
8. Gunakan data dan fakta jika relevan
9. Sertakan estimasi biaya atau budget jika membahas tips

Pastikan konten original, informatif, dan engaging!
`;

        try {
            const completion = await getOpenAIClient().chat.completions.create({
                model: 'gpt-4o-mini', // atau 'gpt-3.5-turbo' untuk lebih murah
                messages: [
                    {
                        role: 'system',
                        content: 'Kamu adalah travel writer profesional yang ahli dalam menulis artikel wisata di Indonesia. Kamu menulis dalam bahasa Indonesia dengan gaya yang engaging, informatif, dan praktis.',
                    },
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
                temperature: 0.8, // Kreativitas tinggi
                max_tokens: 2500,
                response_format: { type: 'json_object' },
            });

            const response = completion.choices[0].message.content;
            if (!response) {
                throw new Error('No response from OpenAI');
            }

            const blogContent = JSON.parse(response) as GeneratedBlogContent;

            return blogContent;
        } catch (error) {
            console.error('Error generating blog with OpenAI:', error);
            throw new Error('Failed to generate blog content with AI');
        }
    }

    async isAvailable(): Promise<boolean> {
        return !!env.OPENAI_API_KEY && env.OPENAI_API_KEY !== 'your-openai-api-key-here';
    }
}

export default new OpenAIService();
