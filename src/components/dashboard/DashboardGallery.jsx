import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Trash2, Upload, X } from 'lucide-react';

export default function DashboardGallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [newFiles, setNewFiles] = useState([]);
  const [uploadMode, setUploadMode] = useState('single'); // 'single' ou 'multiple'

  const load = async () => {
    setLoading(true);
    const data = await base44.entities.GalleryPhoto.list('order');
    setPhotos(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    setNewFiles(uploadMode === 'single' ? [files[0]] : files);
  };

  const addPhotos = async () => {
    if (newFiles.length === 0) return;
    setUploading(true);
    for (const file of newFiles) {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      await base44.entities.GalleryPhoto.create({ url: file_url, alt: file.name, order: photos.length });
    }
    setShowAdd(false);
    setNewFiles([]);
    setUploadMode('single');
    setUploading(false);
    load();
  };

  const removeFile = (idx) => {
    setNewFiles(newFiles.filter((_, i) => i !== idx));
  };

  const deletePhoto = async (id) => {
    if (!confirm('Supprimer cette photo ?')) return;
    await base44.entities.GalleryPhoto.delete(id);
    load();
  };

  return (
    <div>
      {loading ? (
        <div className="text-center py-12 text-muted-foreground font-body">Chargement...</div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-6">
            {photos.map(photo => (
              <div key={photo.id} className="relative group rounded-xl overflow-hidden aspect-square bg-secondary">
                <img src={photo.url} alt={photo.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <button
                    onClick={() => deletePhoto(photo.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-destructive text-white rounded-full hover:bg-destructive/80"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>

          {photos.length === 0 && !showAdd && (
            <div className="text-center py-12 text-muted-foreground font-body">Aucune photo. Ajoutez-en une !</div>
          )}
        </>
      )}

      {/* Add form */}
      {showAdd && (
        <div className="bg-card border-2 border-primary/30 rounded-xl p-5 space-y-4 mb-4">
          <div className="flex items-center gap-3">
            <p className="font-display font-bold text-sm text-primary">Ajouter des photos</p>
            <div className="flex gap-1">
              <button onClick={() => { setUploadMode('single'); setNewFiles([]); }} className={`px-2 py-1 text-xs rounded-lg font-display font-bold transition-colors ${uploadMode === 'single' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground hover:bg-secondary/70'}`}>
                Simple
              </button>
              <button onClick={() => { setUploadMode('multiple'); setNewFiles([]); }} className={`px-2 py-1 text-xs rounded-lg font-display font-bold transition-colors ${uploadMode === 'multiple' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground hover:bg-secondary/70'}`}>
                Multiple
              </button>
            </div>
          </div>

          <label className="block w-full cursor-pointer">
            <div className="border-2 border-dashed border-border rounded-xl h-40 flex flex-col items-center justify-center gap-2 hover:border-primary/50 transition-colors">
              <Upload className="w-8 h-8 text-muted-foreground" />
              <span className="text-sm text-muted-foreground font-body">
                {uploadMode === 'multiple' ? 'Cliquer pour choisir des images' : 'Cliquer pour choisir une image'}
              </span>
            </div>
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" multiple={uploadMode === 'multiple'} />
          </label>

          {newFiles.length > 0 && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-64 overflow-y-auto">
              {newFiles.map((file, idx) => (
                <div key={idx} className="relative group rounded-lg overflow-hidden aspect-square bg-secondary">
                  <img src={URL.createObjectURL(file)} alt="preview" className="w-full h-full object-cover" />
                  <button onClick={() => removeFile(idx)} className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-2">
            <button onClick={addPhotos} disabled={uploading || newFiles.length === 0}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-display font-bold disabled:opacity-50 transition-opacity">
              {uploading ? 'Envoi...' : <><Plus className="w-4 h-4" /> Ajouter {newFiles.length > 1 ? `(${newFiles.length})` : ''}</>}
            </button>
            <button onClick={() => { setShowAdd(false); setNewFiles([]); setUploadMode('single'); }}
              className="flex items-center gap-1 px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-display font-bold">
              <X className="w-4 h-4" /> Annuler
            </button>
          </div>
        </div>
      )}

      {!showAdd && (
        <button onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground rounded-full font-display font-bold text-sm hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" /> Ajouter des photos
        </button>
      )}
    </div>
  );
}