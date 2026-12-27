import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Card from '../../components/ui/Card';
import tourService from '../../services/tour.service';
import type { PackageFacility } from '../../types';

// Image compression utility
const compressImage = (file: File, maxSizeKB: number = 500): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Resize if too large
        const maxDimension = 1200;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = (height / width) * maxDimension;
            width = maxDimension;
          } else {
            width = (width / height) * maxDimension;
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);

        // Compress with quality adjustment
        let quality = 0.8;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);

        // Reduce quality if still too large
        while (dataUrl.length > maxSizeKB * 1024 * 1.37 && quality > 0.1) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }

        resolve(dataUrl);
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

export default function TourFormPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    destination: '',
    durationDays: 3,
    price: 0,
    capacity: 10,
    status: 'inactive' as 'active' | 'inactive',
    photoUrls: [] as string[],
    photoUrlInput: '', // For manual URL input
    facilities: [] as Array<{ type: PackageFacility['facilityType']; description: string }>,
  });

  useEffect(() => {
    if (isEdit && id) {
      loadTour(id);
    }
  }, [id, isEdit]);

  const loadTour = async (tourId: string) => {
    try {
      setLoading(true);
      const tour = await tourService.getTourById(tourId);
      if (tour) {
        setFormData({
          title: tour.title,
          description: tour.description,
          destination: tour.destination,
          durationDays: tour.durationDays,
          price: tour.price,
          capacity: tour.capacity,
          status: tour.status,
          photoUrls: tour.photos?.map(p => p.photoUrl) || [],
          photoUrlInput: '',
          facilities: tour.facilities?.map(f => ({ type: f.facilityType, description: f.description })) || [],
        });
      }
    } catch (error) {
      console.error('Error loading tour:', error);
      alert('Gagal memuat data tour package');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    try {
      const compressedUrls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // Validate file type
        if (!file.type.startsWith('image/')) {
          alert(`File ${file.name} bukan gambar`);
          continue;
        }

        // Validate file size (max 5MB original)
        if (file.size > 5 * 1024 * 1024) {
          alert(`File ${file.name} terlalu besar (max 5MB)`);
          continue;
        }

        // Compress image
        const compressed = await compressImage(file, 500);
        compressedUrls.push(compressed);
      }

      setFormData(prev => ({
        ...prev,
        photoUrls: [...prev.photoUrls, ...compressedUrls],
      }));
    } catch (error) {
      console.error('Error uploading photos:', error);
      alert('Gagal mengupload foto');
    } finally {
      setUploading(false);
      // Reset input
      e.target.value = '';
    }
  };

  const handleAddPhotoUrl = () => {
    if (!formData.photoUrlInput.trim()) return;

    // Validate URL format
    try {
      new URL(formData.photoUrlInput);
      setFormData(prev => ({
        ...prev,
        photoUrls: [...prev.photoUrls, prev.photoUrlInput.trim()],
        photoUrlInput: '',
      }));
    } catch {
      alert('URL tidak valid');
    }
  };

  const handleRemovePhoto = (index: number) => {
    setFormData(prev => ({
      ...prev,
      photoUrls: prev.photoUrls.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (formData.photoUrls.length === 0) {
      alert('Minimal 1 foto harus diupload');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        destination: formData.destination,
        durationDays: formData.durationDays,
        price: formData.price,
        capacity: formData.capacity,
        status: formData.status,
        photoUrls: formData.photoUrls,
        facilities: formData.facilities.filter(f => f.description.trim()).map(f => ({
          type: f.type,
          description: f.description,
        })),
      };

      if (isEdit && id) {
        await tourService.updateTour(id, payload as any);
        alert('Tour package berhasil diupdate!');
      } else {
        await tourService.createTour(payload as any);
        alert('Tour package berhasil dibuat!');
      }
      navigate('/admin/tours');
    } catch (error: any) {
      console.error('Error saving tour:', error);
      const message = error.response?.data?.message || 'Gagal menyimpan tour package';
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  const handleFacilityChange = (index: number, field: 'type' | 'description', value: string) => {
    const newFacilities = [...formData.facilities];
    newFacilities[index] = { ...newFacilities[index], [field]: value };
    setFormData({ ...formData, facilities: newFacilities });
  };

  const addFacility = () => {
    setFormData({
      ...formData,
      facilities: [...formData.facilities, { type: 'hotel', description: '' }],
    });
  };

  const removeFacility = (index: number) => {
    setFormData({
      ...formData,
      facilities: formData.facilities.filter((_, i) => i !== index),
    });
  };

  if (loading && isEdit) {
    return (
      <div className="text-center py-12">
        <span className="material-symbols-outlined animate-spin text-5xl" style={{ color: '#C9A24D' }}>refresh</span>
        <p className="text-body-lg mt-4" style={{ color: '#45464E' }}>Memuat data tour package...</p>
      </div>
    );
  }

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
                    Nama Tour Package <span style={{ color: '#BA1A1A' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="input-field"
                    required
                    maxLength={200}
                    placeholder="e.g. Paket Wisata Bandung 3 Hari 2 Malam"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Destinasi <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.destination}
                      onChange={e => setFormData({ ...formData, destination: e.target.value })}
                      className="input-field"
                      required
                      maxLength={100}
                      placeholder="e.g. Bandung"
                    />
                  </div>

                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Durasi (Hari) <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.durationDays}
                      onChange={e => setFormData({ ...formData, durationDays: Number(e.target.value) })}
                      className="input-field"
                      required
                      min="1"
                      placeholder="3"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Harga (IDR) <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="input-field"
                      required
                      min="0"
                      placeholder="2500000"
                    />
                  </div>

                  <div>
                    <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                      Kapasitas (Pax) <span style={{ color: '#BA1A1A' }}>*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.capacity}
                      onChange={e => setFormData({ ...formData, capacity: Number(e.target.value) })}
                      className="input-field"
                      required
                      min="1"
                      placeholder="20"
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
              </div>
            </Card>

            {/* Photos */}
            <Card>
              <h2 className="font-headline text-xl font-semibold mb-6" style={{ color: '#0F224A' }}>
                Foto Paket Tour <span style={{ color: '#BA1A1A' }}>*</span>
              </h2>

              {/* Upload Photos */}
              <div className="mb-4">
                <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                  Upload Foto (Primary)
                </label>
                <div className="flex items-center gap-3">
                  <label className="btn-primary inline-flex items-center gap-2 cursor-pointer">
                    <span className="material-symbols-outlined">upload</span>
                    {uploading ? 'Mengupload...' : 'Upload Foto'}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                      disabled={uploading}
                    />
                  </label>
                  <span className="text-sm" style={{ color: '#79747E' }}>
                    Max 5MB per foto, otomatis dikompres ke ~500KB
                  </span>
                </div>
              </div>

              {/* Manual URL Input */}
              <div className="mb-4">
                <label className="block text-body-md font-semibold mb-2" style={{ color: '#1B1B1E' }}>
                  Atau Tambah dari URL (Optional)
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={formData.photoUrlInput}
                    onChange={e => setFormData({ ...formData, photoUrlInput: e.target.value })}
                    className="input-field flex-1"
                    placeholder="https://example.com/image.jpg"
                  />
                  <button
                    type="button"
                    onClick={handleAddPhotoUrl}
                    className="btn-secondary px-4"
                  >
                    Add URL
                  </button>
                </div>
              </div>

              {/* Photo Preview Grid */}
              {formData.photoUrls.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {formData.photoUrls.map((url, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={url}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <div className="absolute top-2 left-2 px-2 py-1 rounded text-xs font-semibold text-white" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
                        {index === 0 ? 'Main' : `#${index + 1}`}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(index)}
                        className="absolute top-2 right-2 p-2 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ backgroundColor: '#BA1A1A' }}
                      >
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {formData.photoUrls.length === 0 && (
                <div className="text-center py-8 rounded-lg" style={{ backgroundColor: '#FFF9E5', border: '2px dashed #C9A24D' }}>
                  <span className="material-symbols-outlined text-5xl mb-3" style={{ color: '#795900' }}>add_photo_alternate</span>
                  <p className="text-body-md" style={{ color: '#5D4E00' }}>Belum ada foto</p>
                  <p className="text-sm" style={{ color: '#795900' }}>Upload minimal 1 foto untuk paket tour</p>
                </div>
              )}
            </Card>

            {/* Facilities */}
            <Card>
              <h2 className="font-headline text-xl font-semibold mb-6" style={{ color: '#0F224A' }}>
                Fasilitas
              </h2>
              <div className="space-y-3">
                {formData.facilities.map((facility, index) => (
                  <div key={index} className="flex gap-2">
                    <select
                      value={facility.type}
                      onChange={e => handleFacilityChange(index, 'type', e.target.value)}
                      className="input-field w-48"
                    >
                      <option value="hotel">Hotel</option>
                      <option value="attraction_ticket">Tiket Wisata</option>
                      <option value="meal">Makan</option>
                      <option value="tour_guide">Tour Guide</option>
                      <option value="insurance">Asuransi</option>
                      <option value="other">Lainnya</option>
                    </select>
                    <input
                      type="text"
                      value={facility.description}
                      onChange={e => handleFacilityChange(index, 'description', e.target.value)}
                      className="input-field flex-1"
                      placeholder="e.g. Hotel bintang 4 dengan sarapan"
                    />
                    <button
                      type="button"
                      onClick={() => removeFacility(index)}
                      className="p-2 rounded-lg hover:bg-opacity-5 hover:bg-black transition-colors"
                    >
                      <span className="material-symbols-outlined" style={{ color: '#BA1A1A' }}>delete</span>
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addFacility}
                  className="btn-secondary w-full inline-flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">add</span>
                  Add Facility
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
                      {isEdit ? 'Update Package' : 'Create Package'}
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

            {/* Status */}
            <Card>
              <h3 className="font-headline text-lg font-semibold mb-4" style={{ color: '#0F224A' }}>
                Status
              </h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value="active"
                    checked={formData.status === 'active'}
                    onChange={e => setFormData({ ...formData, status: e.target.value as 'active' })}
                    className="w-5 h-5"
                    style={{ accentColor: '#C9A24D' }}
                  />
                  <div>
                    <p className="font-semibold" style={{ color: '#1B1B1E' }}>Active</p>
                    <p className="text-sm" style={{ color: '#45464E' }}>Tampilkan di website publik</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value="inactive"
                    checked={formData.status === 'inactive'}
                    onChange={e => setFormData({ ...formData, status: e.target.value as 'inactive' })}
                    className="w-5 h-5"
                    style={{ accentColor: '#C9A24D' }}
                  />
                  <div>
                    <p className="font-semibold" style={{ color: '#1B1B1E' }}>Inactive</p>
                    <p className="text-sm" style={{ color: '#45464E' }}>Draft / tidak ditampilkan</p>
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
                    <p className="text-sm font-semibold mb-1" style={{ color: '#261A00' }}>Tips Upload Foto</p>
                    <ul className="text-sm space-y-1" style={{ color: '#5D4E00' }}>
                      <li>• Foto pertama = foto utama</li>
                      <li>• Format: JPG, PNG, WEBP</li>
                      <li>• Ukuran max: 5MB original</li>
                      <li>• Auto-kompres ke ~500KB</li>
                      <li>• Dimensi optimal: 1200px</li>
                    </ul>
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
