import { useState } from 'react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'payment' | 'itinerary' | 'transportation' | 'general';
}

export default function FAQsListPage() {
  // Mock FAQ data - nanti bisa connect ke backend
  const [faqs, setFaqs] = useState<FAQ[]>([
    {
      id: '1',
      question: 'Bagaimana cara memesan paket tour?',
      answer: 'Anda dapat memesan paket tour dengan mengklik tombol "Pesan Sekarang" pada paket yang diinginkan, mengisi form booking, dan menghubungi kami via WhatsApp untuk konfirmasi.',
      category: 'booking',
    },
    {
      id: '2',
      question: 'Apakah bisa reschedule atau refund?',
      answer: 'Reschedule dapat dilakukan maksimal 7 hari sebelum keberangkatan. Untuk refund, berlaku syarat dan ketentuan sesuai dengan kebijakan pembatalan kami.',
      category: 'booking',
    },
    {
      id: '3',
      question: 'Metode pembayaran apa saja yang tersedia?',
      answer: 'Kami menerima pembayaran melalui transfer bank (BCA, Mandiri, BNI), e-wallet (GoPay, OVO, Dana), dan credit card. Detail rekening akan diberikan setelah konfirmasi booking.',
      category: 'payment',
    },
    {
      id: '4',
      question: 'Apakah ada DP atau harus bayar full?',
      answer: 'Anda dapat membayar DP 30% untuk konfirmasi booking, dan pelunasan maksimal 3 hari sebelum keberangkatan.',
      category: 'payment',
    },
    {
      id: '5',
      question: 'Apakah itinerary bisa diubah?',
      answer: 'Ya, itinerary dapat disesuaikan dengan kebutuhan Anda. Silakan diskusikan dengan tim kami via WhatsApp untuk custom itinerary.',
      category: 'itinerary',
    },
    {
      id: '6',
      question: 'Apakah sudah termasuk makan?',
      answer: 'Detail inclusion makanan dapat dilihat di setiap paket. Umumnya sudah termasuk breakfast dan beberapa main meal sesuai program.',
      category: 'itinerary',
    },
    {
      id: '7',
      question: 'Apakah sudah termasuk transportasi selama tour?',
      answer: 'Ya, sudah termasuk transportasi selama tour (mobil + driver). Tiket pesawat/kereta ke kota tujuan tidak termasuk kecuali disebutkan.',
      category: 'transportation',
    },
    {
      id: '8',
      question: 'Berapa lama sebelumnya harus booking?',
      answer: 'Minimal 3 hari sebelum tanggal keberangkatan. Untuk weekend atau high season, disarankan booking minimal 1-2 minggu sebelumnya.',
      category: 'general',
    },
    {
      id: '9',
      question: 'Apakah ada minimal peserta?',
      answer: 'Minimal peserta berbeda untuk setiap paket, umumnya minimal 2 pax. Untuk private trip, 1 pax juga bisa dengan harga berbeda.',
      category: 'general',
    },
  ]);

  const [filterCategory, setFilterCategory] = useState<'all' | FAQ['category']>('all');
  const [editingFaq, setEditingFaq] = useState<FAQ | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const categories = [
    { value: 'all', label: 'All', icon: 'list' },
    { value: 'booking', label: 'Booking', icon: 'confirmation_number' },
    { value: 'payment', label: 'Payment', icon: 'credit_card' },
    { value: 'itinerary', label: 'Itinerary', icon: 'event' },
    { value: 'transportation', label: 'Transportation', icon: 'directions_car' },
    { value: 'general', label: 'General', icon: 'help' },
  ];

  const filteredFaqs = filterCategory === 'all'
    ? faqs
    : faqs.filter(faq => faq.category === filterCategory);

  const handleDelete = (id: string) => {
    if (!confirm('Yakin ingin menghapus FAQ ini?')) return;
    setFaqs(faqs.filter(f => f.id !== id));
    alert('FAQ berhasil dihapus!');
  };

  const handleEdit = (faq: FAQ) => {
    setEditingFaq(faq);
    setShowAddForm(true);
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const faqData: FAQ = {
      id: editingFaq?.id || Date.now().toString(),
      question: formData.get('question') as string,
      answer: formData.get('answer') as string,
      category: formData.get('category') as FAQ['category'],
    };

    if (editingFaq) {
      setFaqs(faqs.map(f => f.id === editingFaq.id ? faqData : f));
      alert('FAQ berhasil diupdate!');
    } else {
      setFaqs([...faqs, faqData]);
      alert('FAQ berhasil ditambahkan!');
    }

    setShowAddForm(false);
    setEditingFaq(null);
  };

  const getCategoryBadgeVariant = (category: FAQ['category']) => {
    switch (category) {
      case 'booking':
        return 'gold';
      case 'payment':
        return 'success';
      default:
        return 'default';
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-headline text-4xl font-bold mb-2" style={{ color: '#0F224A' }}>
            FAQs Management
          </h1>
          <p className="text-body-lg" style={{ color: '#45464E' }}>
            Kelola pertanyaan yang sering diajukan
          </p>
        </div>
        <button
          onClick={() => {
            setEditingFaq(null);
            setShowAddForm(true);
          }}
          className="btn-gold inline-flex items-center gap-2 px-6 py-3"
        >
          <span className="material-symbols-outlined">add</span>
          Add New FAQ
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <Card className="mb-6 border-2" style={{ borderColor: '#C9A24D' }}>
          <form onSubmit={handleSave}>
            <h2 className="font-headline text-xl font-semibold mb-6" style={{ color: '#0F224A' }}>
              {editingFaq ? 'Edit FAQ' : 'Add New FAQ'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                  Category <span style={{ color: '#BA1A1A' }}>*</span>
                </label>
                <select
                  name="category"
                  defaultValue={editingFaq?.category || 'general'}
                  className="input-field"
                  required
                >
                  <option value="booking">Booking</option>
                  <option value="payment">Payment</option>
                  <option value="itinerary">Itinerary</option>
                  <option value="transportation">Transportation</option>
                  <option value="general">General</option>
                </select>
              </div>

              <div>
                <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                  Question <span style={{ color: '#BA1A1A' }}>*</span>
                </label>
                <input
                  type="text"
                  name="question"
                  defaultValue={editingFaq?.question || ''}
                  className="input-field"
                  required
                  placeholder="Bagaimana cara memesan paket tour?"
                />
              </div>

              <div>
                <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                  Answer <span style={{ color: '#BA1A1A' }}>*</span>
                </label>
                <textarea
                  name="answer"
                  defaultValue={editingFaq?.answer || ''}
                  className="input-field"
                  rows={4}
                  required
                  placeholder="Jawaban lengkap untuk pertanyaan ini..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <span className="material-symbols-outlined">save</span>
                  {editingFaq ? 'Update FAQ' : 'Add FAQ'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingFaq(null);
                  }}
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  <span className="material-symbols-outlined">close</span>
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </Card>
      )}

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3">
        {categories.map(cat => (
          <button
            key={cat.value}
            onClick={() => setFilterCategory(cat.value as any)}
            className={`inline-flex items-center gap-2 px-5 py-2 rounded-full font-semibold transition-colors ${
              filterCategory === cat.value ? 'text-white' : ''
            }`}
            style={
              filterCategory === cat.value
                ? { backgroundColor: '#0F224A' }
                : { backgroundColor: '#EFEDF1', color: '#1B1B1E' }
            }
          >
            <span className="material-symbols-outlined text-lg">{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* FAQs List */}
      {filteredFaqs.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <span className="material-symbols-outlined text-6xl mb-4" style={{ color: '#C5C6D0' }}>
              quiz
            </span>
            <p className="text-body-lg mb-2" style={{ color: '#45464E' }}>Belum ada FAQ</p>
            <p className="text-body-sm mb-6" style={{ color: '#75767E' }}>
              Tambahkan FAQ pertama untuk kategori ini
            </p>
            <button
              onClick={() => {
                setEditingFaq(null);
                setShowAddForm(true);
              }}
              className="btn-primary inline-flex items-center gap-2"
            >
              <span className="material-symbols-outlined">add</span>
              Add FAQ
            </button>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredFaqs.map((faq) => (
            <Card key={faq.id}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge variant={getCategoryBadgeVariant(faq.category)}>
                      {faq.category}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-lg mb-2" style={{ color: '#0F224A' }}>
                    {faq.question}
                  </h3>
                  <p className="text-body-md" style={{ color: '#45464E' }}>
                    {faq.answer}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEdit(faq)}
                    className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                    title="Edit"
                  >
                    <span className="material-symbols-outlined" style={{ color: '#795900' }}>edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(faq.id)}
                    className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                    title="Delete"
                  >
                    <span className="material-symbols-outlined" style={{ color: '#BA1A1A' }}>delete</span>
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
