import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Accordion from '../components/ui/Accordion';

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock FAQ data - nanti bisa diganti dengan API call
  const allFaqs = [
    {
      id: '1',
      question: 'Bagaimana cara memesan paket tour?',
      answer: 'Anda dapat memesan paket tour dengan mengklik tombol "Pesan Sekarang" pada paket yang diinginkan, mengisi form booking, dan menghubungi kami via WhatsApp untuk konfirmasi.',
      category: 'booking' as const,
    },
    {
      id: '2',
      question: 'Apakah bisa reschedule atau refund?',
      answer: 'Reschedule dapat dilakukan maksimal 7 hari sebelum keberangkatan. Untuk refund, berlaku syarat dan ketentuan sesuai dengan kebijakan pembatalan kami.',
      category: 'booking' as const,
    },
    {
      id: '3',
      question: 'Metode pembayaran apa saja yang tersedia?',
      answer: 'Kami menerima pembayaran melalui transfer bank (BCA, Mandiri, BNI), e-wallet (GoPay, OVO, Dana), dan credit card. Detail rekening akan diberikan setelah konfirmasi booking.',
      category: 'payment' as const,
    },
    {
      id: '4',
      question: 'Apakah ada DP atau harus bayar full?',
      answer: 'Anda dapat membayar DP 30% untuk konfirmasi booking, dan pelunasan maksimal 3 hari sebelum keberangkatan.',
      category: 'payment' as const,
    },
    {
      id: '5',
      question: 'Apakah itinerary bisa diubah?',
      answer: 'Ya, itinerary dapat disesuaikan dengan kebutuhan Anda. Silakan diskusikan dengan tim kami via WhatsApp untuk custom itinerary.',
      category: 'itinerary' as const,
    },
    {
      id: '6',
      question: 'Apakah sudah termasuk makan?',
      answer: 'Detail inclusion makanan dapat dilihat di setiap paket. Umumnya sudah termasuk breakfast dan beberapa main meal sesuai program.',
      category: 'itinerary' as const,
    },
    {
      id: '7',
      question: 'Apakah sudah termasuk transportasi selama tour?',
      answer: 'Ya, sudah termasuk transportasi selama tour (mobil + driver). Tiket pesawat/kereta ke kota tujuan tidak termasuk kecuali disebutkan.',
      category: 'transportation' as const,
    },
    {
      id: '8',
      question: 'Berapa lama sebelumnya harus booking?',
      answer: 'Minimal 3 hari sebelum tanggal keberangkatan. Untuk weekend atau high season, disarankan booking minimal 1-2 minggu sebelumnya.',
      category: 'general' as const,
    },
    {
      id: '9',
      question: 'Apakah ada minimal peserta?',
      answer: 'Minimal peserta berbeda untuk setiap paket, umumnya minimal 2 pax. Untuk private trip, 1 pax juga bisa dengan harga berbeda.',
      category: 'general' as const,
    },
  ];

  const faqs = selectedCategory === 'all'
    ? allFaqs
    : allFaqs.filter(faq => faq.category === selectedCategory);

  const categories = [
    { value: 'all', label: 'Semua', icon: 'list' },
    { value: 'booking', label: 'Booking', icon: 'confirmation_number' },
    { value: 'payment', label: 'Pembayaran', icon: 'credit_card' },
    { value: 'itinerary', label: 'Itinerary', icon: 'event' },
    { value: 'transportation', label: 'Transportasi', icon: 'directions_car' },
    { value: 'general', label: 'Umum', icon: 'help' },
  ];

  const accordionItems = faqs.map(faq => ({
    title: faq.question,
    content: <p className="leading-relaxed">{faq.answer}</p>,
  }));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Header */}
      <section style={{ backgroundColor: '#0F224A', color: '#FFFFFF' }} className="py-16">
        <div className="container-custom text-center">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <span className="material-symbols-outlined text-5xl" style={{ color: '#C9A24D' }}>
              quiz
            </span>
            <h1 className="font-headline text-4xl md:text-5xl font-bold">
              FAQ
            </h1>
          </div>
          <p className="text-body-lg max-w-2xl mx-auto" style={{ color: '#E6E1E5' }}>
            Temukan jawaban untuk pertanyaan umum seputar booking, pembayaran, dan itinerary
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-section flex-grow">
        <div className="container-custom max-w-4xl">
          {/* Category Filter */}
          <div className="mb-8 flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-body text-body-md font-semibold transition-all ${selectedCategory === cat.value
                  ? ''
                  : ''
                  }`}
                style={
                  selectedCategory === cat.value
                    ? { backgroundColor: '#0F224A', color: '#FFFFFF' }
                    : { backgroundColor: '#EFEDF1', color: '#45464E' }
                }
              >
                <span className="material-symbols-outlined text-lg">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          {faqs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-body-lg" style={{ color: '#45464E' }}>
                Tidak ada FAQ untuk kategori ini
              </p>
            </div>
          ) : (
            <div className="rounded-xl p-6" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <Accordion items={accordionItems} />
            </div>
          )}

          {/* Contact CTA */}
          <div className="mt-12 text-center rounded-xl p-8" style={{ backgroundColor: '#FFF9E5' }}>
            <h3 className="font-headline text-2xl font-semibold mb-3" style={{ color: '#0F224A' }}>
              Masih ada pertanyaan?
            </h3>
            <p className="text-body-md mb-6" style={{ color: '#45464E' }}>
              Hubungi kami langsung via WhatsApp untuk konsultasi gratis
            </p>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Bintang%20Vacation%2C%20saya%20ingin%20bertanya"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-body-lg px-8 py-4 inline-flex items-center gap-2"
            >
              <span className="material-symbols-outlined">chat</span>
              Chat WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
