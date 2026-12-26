import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Card from '../../components/ui/Card';
import tourService from '../../services/tour.service';

export default function TourFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    city: 'bandung' as 'jakarta' | 'bandung' | 'yogyakarta' | 'malang',
    duration: '',
    price: 0,
    pricePerPax: 0,
    description: '',
    highlights: [''],
    inclusions: [''],
    exclusions: [''],
    image: '',
    featured: false,
    minPax: 2,
    maxPax: 10,
  });

  useEffect(() => {
    if (isEdit && id) {
      loadTour(id);
    }
  }, [id, isEdit]);

  const loadTour = async (tourId: string) => {
    try {
      const tour = await tourService.getTourById(tourId);
      if (tour) {
        setFormData({
          title: tour.title,
          city: tour.city,
          duration: tour.duration,
          price: tour.price,
          pricePerPax: tour.pricePerPax,
          description: tour.description,
          highlights: tour.highlights,
          inclusions: tour.inclusions,
          exclusions: tour.exclusions,
          image: tour.image,
          featured: tour.featured,
          minPax: tour.minPax,
          maxPax: tour.maxPax,
        });
      }
    } catch (error) {
      console.error('Error loading tour:', error);
      alert('Gagal memuat data tour');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Filter empty strings from arrays
      const cleanData = {
        ...formData,
        highlights: formData.highlights.filter(h => h.trim()),
        inclusions: formData.inclusions.filter(i => i.trim()),
        exclusions: formData.exclusions.filter(e => e.trim()),
      };

      if (isEdit && id) {
        await tourService.updateTour(id, cleanData);
        alert('Tour berhasil diupdate!');
      } else {
        await tourService.createTour(cleanData);
        alert('Tour berhasil dibuat!');
      }
      navigate('/admin/tours');
    } catch (error) {
      console.error('Error saving tour:', error);
      alert('Gagal menyimpan tour');
    } finally {
      setLoading(false);
    }
  };

  const handleArrayChange = (field: 'highlights' | 'inclusions' | 'exclusions', index: number, value: string) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({ ...formData, [field]: newArray });
  };

  const addArrayItem = (field: 'highlights' | 'inclusions' | 'exclusions') => {
    setFormData({ ...formData, [field]: [...formData[field], ''] });
  };

  const removeArrayItem = (field: 'highlights' | 'inclusions' | 'exclusions', index: number) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray });
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-bold mb-2" style={{ color: '#0F224A' }}>
          {isEdit ? 'Edit Tour Package' : 'Add New Tour Package'}
        </h1>
        <p className="text-body-lg" style={{ color: '#45464E' }}>
          {isEdit ? 'Update informasi paket tour' : 'Buat paket tour baru'}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info */}
            <Card>
              <h2 className="font-headline text-xl font-semibold mb-6" style={{ color: '#0F224A' }}>
                Informasi Dasar
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                    Nama Tour <span style={{ color: '#BA1A1A' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="input-field"
                    required
                    placeholder="e.g. Paket Wisata Bandung 3H2M"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Kota <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <select
                      value={formData.city}
                      onChange={e => setFormData({ ...formData, city: e.target.value as any })}
                      className="input-field"
                      required
                    >
                      <option value="bandung">Bandung</option>
                      <option value="yogyakarta">Yogyakarta</option>
                      <option value="jakarta">Jakarta</option>
                      <option value="malang">Malang</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Durasi <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.duration}
                      onChange={e => setFormData({ ...formData, duration: e.target.value })}
                      className="input-field"
                      required
                      placeholder="e.g. 3H2M"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Harga Total <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="input-field"
                      required
                      placeholder="2500000"
                    />
                  </div>

                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Harga Per Pax <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.pricePerPax}
                      onChange={e => setFormData({ ...formData, pricePerPax: Number(e.target.value) })}
                      className="input-field"
                      required
                      placeholder="1250000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Min Pax
                    </label>
                    <input
                      type="number"
                      value={formData.minPax}
                      onChange={e => setFormData({ ...formData, minPax: Number(e.target.value) })}
                      className="input-field"
                      min="1"
                    />
                  </div>

                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Max Pax
                    </label>
                    <input
                      type="number"
                      value={formData.maxPax}
                      onChange={e => setFormData({ ...formData, maxPax: Number(e.target.value) })}
                      className="input-field"
                      min="1"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                    Deskripsi <span style={{ color: '#BA1A1A' }}>*</span>
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    className="input-field"
                    rows={5}
                    required
                    placeholder="Deskripsi lengkap tentang paket tour..."
                  />
                </div>

                <div>
                  <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                    URL Gambar <span style={{ color: '#BA1A1A' }}>*</span>
                  </label>
                  <input
                    type="url"
                    value={formData.image}
                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                    className="input-field"
                    required
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.image && (
                    <div className="mt-3">
                      <img
                        src={formData.image}
                        alt="Preview"
                        className="w-full h-48 object-cover rounded-lg"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </Card>

            {/* Highlights */}
            <Card>
              <h2 className="font-headline text-xl font-semibold mb-6" style={{ color: '#0F224A' }}>
                Highlights
              </h2>
              <div className="space-y-3">
                {formData.highlights.map((highlight, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={highlight}
                      onChange={e => handleArrayChange('highlights', index, e.target.value)}
                      className="input-field flex-1"
                      placeholder="e.g. Kunjungi Tangkuban Perahu"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('highlights', index)}
                      className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                    >
                      <span className="material-symbols-outlined" style={{ color: '#BA1A1A' }}>delete</span>
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem('highlights')}
                  className="btn-secondary w-full inline-flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">add</span>
                  Add Highlight
                </button>
              </div>
            </Card>

            {/* Inclusions */}
            <Card>
              <h2 className="font-headline text-xl font-semibold mb-6" style={{ color: '#0F224A' }}>
                Inclusions (Sudah Termasuk)
              </h2>
              <div className="space-y-3">
                {formData.inclusions.map((inclusion, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={inclusion}
                      onChange={e => handleArrayChange('inclusions', index, e.target.value)}
                      className="input-field flex-1"
                      placeholder="e.g. Hotel 2 malam"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('inclusions', index)}
                      className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                    >
                      <span className="material-symbols-outlined" style={{ color: '#BA1A1A' }}>delete</span>
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem('inclusions')}
                  className="btn-secondary w-full inline-flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">add</span>
                  Add Inclusion
                </button>
              </div>
            </Card>

            {/* Exclusions */}
            <Card>
              <h2 className="font-headline text-xl font-semibold mb-6" style={{ color: '#0F224A' }}>
                Exclusions (Tidak Termasuk)
              </h2>
              <div className="space-y-3">
                {formData.exclusions.map((exclusion, index) => (
                  <div key={index} className="flex gap-2">
                    <input
                      type="text"
                      value={exclusion}
                      onChange={e => handleArrayChange('exclusions', index, e.target.value)}
                      className="input-field flex-1"
                      placeholder="e.g. Tiket pesawat"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('exclusions', index)}
                      className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                    >
                      <span className="material-symbols-outlined" style={{ color: '#BA1A1A' }}>delete</span>
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem('exclusions')}
                  className="btn-secondary w-full inline-flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">add</span>
                  Add Exclusion
                </button>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Actions */}
            <Card>
              <h3 className="font-headline text-lg font-semibold mb-4" style={{ color: '#0F224A' }}>
                Actions
              </h3>
              <div className="space-y-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full inline-flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="material-symbols-outlined animate-spin">refresh</span>
                      Saving...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined">save</span>
                      {isEdit ? 'Update Tour' : 'Create Tour'}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/admin/tours')}
                  className="btn-secondary w-full inline-flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">close</span>
                  Cancel
                </button>
              </div>
            </Card>

            {/* Settings */}
            <Card>
              <h3 className="font-headline text-lg font-semibold mb-4" style={{ color: '#0F224A' }}>
                Settings
              </h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={e => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-5 h-5 rounded"
                    style={{ accentColor: '#C9A24D' }}
                  />
                  <div>
                    <p className="font-semibold" style={{ color: '#1B1B1E' }}>Featured Tour</p>
                    <p className="text-sm" style={{ color: '#45464E' }}>Tampilkan di homepage</p>
                  </div>
                </label>
              </div>
            </Card>

            {/* Info */}
            <Card>
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#FFF9E5' }}>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined" style={{ color: '#795900' }}>info</span>
                  <div>
                    <p className="text-sm font-semibold mb-1" style={{ color: '#261A00' }}>Tips</p>
                    <p className="text-sm" style={{ color: '#5D4E00' }}>
                      Pastikan semua field terisi dengan benar. Gunakan gambar berkualitas tinggi untuk hasil terbaik.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
