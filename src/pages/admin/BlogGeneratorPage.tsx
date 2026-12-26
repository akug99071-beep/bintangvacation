import { useState } from 'react';
import Card from '../../components/ui/Card';
import blogService from '../../services/blog.service';

interface GeneratedBlog {
  title: string;
  excerpt: string;
  content: string;
  keywords: string[];
}

export default function BlogGeneratorPage() {
  const [loading, setLoading] = useState(false);
  const [generatedBlog, setGeneratedBlog] = useState<GeneratedBlog | null>(null);

  const [formData, setFormData] = useState({
    destination: '',
    tone: 'informative',
    topics: [] as string[],
    length: 'medium',
  });

  const destinations = ['Bandung', 'Yogyakarta', 'Jakarta', 'Malang', 'Bali', 'Raja Ampat'];
  const tones = [
    { value: 'informative', label: 'Informatif & Edukatif' },
    { value: 'casual', label: 'Santai & Friendly' },
    { value: 'inspiring', label: 'Inspiratif & Motivasi' },
    { value: 'practical', label: 'Praktis & Tips' },
  ];

  const topicOptions = [
    'Tempat Wisata',
    'Kuliner Lokal',
    'Budaya & Tradisi',
    'Tips Perjalanan',
    'Akomodasi',
    'Transportasi',
    'Hidden Gems',
    'Photography Spots',
  ];

  const handleGenerate = async () => {
    setLoading(true);

    try {
      // Simulate AI generation (replace with real API call)
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock generated content
      const generated: GeneratedBlog = {
        title: `Panduan Lengkap Wisata ${formData.destination}: Destinasi, Kuliner, dan Tips Perjalanan`,
        excerpt: `Jelajahi keindahan ${formData.destination} dengan panduan lengkap ini. Temukan tempat wisata terbaik, kuliner lokal yang wajib dicoba, dan tips praktis untuk perjalanan yang tak terlupakan.`,
        content: generateMockContent(formData.destination),
        keywords: ['wisata', formData.destination.toLowerCase(), 'travel', 'indonesia', 'liburan'],
      };

      setGeneratedBlog(generated);
    } catch (error) {
      console.error('Error generating blog:', error);
      alert('Gagal generate blog. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const generateMockContent = (destination: string) => {
    return `
# Menjelajahi Keindahan ${destination}

${destination} adalah salah satu destinasi wisata favorit di Indonesia yang menawarkan berbagai pengalaman menarik. Dari keindahan alam hingga kekayaan budaya, kota ini memiliki segala yang Anda butuhkan untuk liburan yang sempurna.

## Destinasi Wisata Populer

Berikut adalah beberapa tempat wisata yang wajib Anda kunjungi saat berada di ${destination}:

### 1. [Landmark Utama]
Landmark ikonik ini merupakan simbol dari ${destination}. Dengan arsitektur yang memukau dan pemandangan yang indah, tempat ini menjadi spot foto favorit wisatawan.

### 2. [Kawasan Wisata Alam]
Nikmati keindahan alam ${destination} di kawasan wisata alam yang menawarkan udara segar dan pemandangan yang menenangkan.

### 3. [Museum atau Galeri]
Pelajari sejarah dan budaya ${destination} melalui koleksi museum yang lengkap dan informatif.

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

## Itinerary Recommended

**Hari 1**: Arrival → Check-in hotel → Jelajahi pusat kota → Makan malam kuliner lokal

**Hari 2**: Wisata alam → Lunch di restoran tradisional → Belanja oleh-oleh → Sunset viewing

**Hari 3**: Museum hopping → Kuliner street food → Explore hidden gems → Departure

## Kesimpulan

${destination} adalah destinasi yang sempurna untuk berbagai jenis wisatawan. Dengan persiapan yang matang dan panduan ini, perjalanan Anda pasti akan menjadi pengalaman yang tak terlupakan!

**Siap menjelajahi ${destination}?** Hubungi Bintang Vacation untuk paket tour yang sesuai dengan kebutuhan Anda!
`.trim();
  };

  const handleSaveAsDraft = async () => {
    if (!generatedBlog) return;

    try {
      await blogService.createBlog({
        title: generatedBlog.title,
        excerpt: generatedBlog.excerpt,
        content: generatedBlog.content,
        city: formData.destination,
        author: 'AI Generated',
        readTime: formData.length === 'short' ? 3 : formData.length === 'medium' ? 5 : 8,
        isPublished: false,
      });
      alert('Blog saved as draft successfully!');
    } catch (error) {
      console.error('Error saving blog:', error);
      alert('Failed to save blog');
    }
  };

  const handlePublish = async () => {
    if (!generatedBlog) return;

    try {
      await blogService.createBlog({
        title: generatedBlog.title,
        excerpt: generatedBlog.excerpt,
        content: generatedBlog.content,
        city: formData.destination,
        author: 'AI Generated',
        readTime: formData.length === 'short' ? 3 : formData.length === 'medium' ? 5 : 8,
        isPublished: true,
      });
      alert('Blog published successfully!');
      // Reset form
      setGeneratedBlog(null);
      setFormData({
        destination: '',
        tone: 'informative',
        topics: [],
        length: 'medium',
      });
    } catch (error) {
      console.error('Error publishing blog:', error);
      alert('Failed to publish blog');
    }
  };

  const toggleTopic = (topic: string) => {
    setFormData(prev => ({
      ...prev,
      topics: prev.topics.includes(topic)
        ? prev.topics.filter(t => t !== topic)
        : [...prev.topics, topic],
    }));
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold mb-2" style={{ color: '#0F224A' }}>
          AI Blog Generator
        </h1>
        <p className="text-body-lg" style={{ color: '#45464E' }}>
          Generate konten blog berkualitas dengan AI dalam hitungan detik
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generator Form */}
        <div className="lg:col-span-1">
          <Card>
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-2xl" style={{ color: '#C9A24D' }}>
                auto_awesome
              </span>
              <h2 className="font-headline text-xl font-semibold" style={{ color: '#0F224A' }}>
                Generator Settings
              </h2>
            </div>

            <div className="space-y-6">
              {/* Destination */}
              <div>
                <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                  Destinasi <span style={{ color: '#BA1A1A' }}>*</span>
                </label>
                <select
                  value={formData.destination}
                  onChange={e => setFormData({ ...formData, destination: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="">Pilih Destinasi</option>
                  {destinations.map(dest => (
                    <option key={dest} value={dest}>{dest}</option>
                  ))}
                </select>
              </div>

              {/* Tone */}
              <div>
                <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                  Tone & Style
                </label>
                <select
                  value={formData.tone}
                  onChange={e => setFormData({ ...formData, tone: e.target.value })}
                  className="input-field"
                >
                  {tones.map(tone => (
                    <option key={tone.value} value={tone.value}>{tone.label}</option>
                  ))}
                </select>
              </div>

              {/* Topics */}
              <div>
                <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                  Topik yang Dibahas
                </label>
                <div className="flex flex-wrap gap-2">
                  {topicOptions.map(topic => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => toggleTopic(topic)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${formData.topics.includes(topic) ? 'text-white' : ''
                        }`}
                      style={
                        formData.topics.includes(topic)
                          ? { backgroundColor: '#0F224A' }
                          : { backgroundColor: '#EFEDF1', color: '#45464E' }
                      }
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              {/* Length */}
              <div>
                <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                  Panjang Artikel
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'short', label: 'Pendek (300-500 kata)' },
                    { value: 'medium', label: 'Sedang (500-800 kata)' },
                    { value: 'long', label: 'Panjang (800-1200 kata)' },
                  ].map(option => (
                    <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="length"
                        value={option.value}
                        checked={formData.length === option.value}
                        onChange={e => setFormData({ ...formData, length: e.target.value })}
                        className="w-4 h-4"
                      />
                      <span className="text-body-md" style={{ color: '#1B1B1E' }}>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={!formData.destination || loading}
                className="btn-gold w-full text-lg py-4 inline-flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">refresh</span>
                    Generating...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined">auto_awesome</span>
                    Generate Blog
                  </>
                )}
              </button>

              <p className="text-body-sm text-center" style={{ color: '#45464E' }}>
                💡 AI akan generate blog sesuai dengan pengaturan Anda
              </p>
            </div>
          </Card>
        </div>

        {/* Preview */}
        <div className="lg:col-span-2">
          {generatedBlog ? (
            <Card>
              <div className="space-y-6">
                {/* Preview Header */}
                <div className="flex items-center justify-between pb-4" style={{ borderBottom: '1px solid #C5C6D0' }}>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined" style={{ color: '#0F9966' }}>check_circle</span>
                    <h2 className="font-headline text-xl font-semibold" style={{ color: '#0F224A' }}>
                      Blog Generated Successfully!
                    </h2>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveAsDraft}
                      className="btn-secondary px-4 py-2 inline-flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-lg">draft</span>
                      Save Draft
                    </button>
                    <button
                      onClick={handlePublish}
                      className="btn-primary px-4 py-2 inline-flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-lg">publish</span>
                      Publish
                    </button>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-body-sm font-semibold mb-2" style={{ color: '#45464E' }}>
                    Title
                  </label>
                  <input
                    type="text"
                    value={generatedBlog.title}
                    onChange={e => setGeneratedBlog({ ...generatedBlog, title: e.target.value })}
                    className="input-field font-headline text-2xl font-bold"
                    style={{ color: '#0F224A' }}
                  />
                </div>

                {/* Excerpt */}
                <div>
                  <label className="block text-body-sm font-semibold mb-2" style={{ color: '#45464E' }}>
                    Excerpt
                  </label>
                  <textarea
                    value={generatedBlog.excerpt}
                    onChange={e => setGeneratedBlog({ ...generatedBlog, excerpt: e.target.value })}
                    className="input-field"
                    rows={3}
                  />
                </div>

                {/* Keywords */}
                <div>
                  <label className="block text-body-sm font-semibold mb-2" style={{ color: '#45464E' }}>
                    Keywords (SEO)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {generatedBlog.keywords.map((keyword, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full text-sm"
                        style={{ backgroundColor: '#FFDF9F', color: '#261A00' }}
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <label className="block text-body-sm font-semibold mb-2" style={{ color: '#45464E' }}>
                    Content (Markdown)
                  </label>
                  <textarea
                    value={generatedBlog.content}
                    onChange={e => setGeneratedBlog({ ...generatedBlog, content: e.target.value })}
                    className="input-field font-mono"
                    rows={20}
                    style={{ fontSize: '13px' }}
                  />
                </div>

                {/* Preview Rendered */}
                <div className="p-6 rounded-lg" style={{ backgroundColor: '#F5F3F7' }}>
                  <p className="text-body-sm font-semibold mb-4" style={{ color: '#45464E' }}>
                    Preview:
                  </p>
                  <div
                    className="prose prose-sm max-w-none"
                    style={{ color: '#1B1B1E' }}
                    dangerouslySetInnerHTML={{ __html: generatedBlog.content.replace(/\n/g, '<br/>') }}
                  />
                </div>
              </div>
            </Card>
          ) : (
            <Card>
              <div className="text-center py-16">
                <span className="material-symbols-outlined text-6xl mb-4" style={{ color: '#C5C6D0' }}>
                  article
                </span>
                <p className="text-body-lg" style={{ color: '#45464E' }}>
                  Hasil generate akan muncul di sini
                </p>
                <p className="text-body-sm mt-2" style={{ color: '#75767E' }}>
                  Atur parameter di sebelah kiri dan klik Generate Blog
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
