import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Pencil, Trash2, X, Check, Upload } from 'lucide-react';

const EMPTY = { name: '', desc: '', price: '', image: '', order: 0 };

export default function DashboardMenuStars() {
  const [stars, setStars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState(EMPTY);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    setLoading(true);
    const data = await base44.entities.MenuStar.list('order');
    setStars(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const uploadImage = async (file, setter) => {
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setter(prev => ({ ...prev, image: file_url }));
    setUploading(false);
  };

  const saveEdit = async (id) => {
    await base44.entities.MenuStar.update(id, editData);
    setEditingId(null);
    load();
  };

  const deleteItem = async (id) => {
    if (!confirm('Supprimer cette carte star ?')) return;
    await base44.entities.MenuStar.delete(id);
    load();
  };

  const addItem = async () => {
    if (!newItem.name || !newItem.price) return;
    await base44.entities.MenuStar.create({ ...newItem, order: stars.length });
    setNewItem(EMPTY);
    setShowAdd(false);
    load();
  };

  return (
    <div>
      {loading ? (
        <div className="text-center py-12 text-muted-foreground font-body">Chargement...</div>
      ) : (
        <div className="space-y-3">
          {stars.length === 0 && !showAdd && (
            <div className="text-center py-12 text-muted-foreground font-body">Aucune carte star. Ajoutez-en une !</div>
          )}

          {stars.map(item => (
            <div key={item.id} className="bg-card rounded-xl border border-border p-4">
              {editingId === item.id ? (
                <div className="space-y-3">
                  <div className="flex gap-3">
                    {editData.image && (
                      <img src={editData.image} alt="" className="w-20 h-20 object-cover rounded-lg shrink-0" />
                    )}
                    <div className="flex-1 space-y-2">
                      <input value={editData.name} onChange={e => setEditData({ ...editData, name: e.target.value })}
                        placeholder="Nom *" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
                      <input value={editData.desc} onChange={e => setEditData({ ...editData, desc: e.target.value })}
                        placeholder="Description" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
                      <input value={editData.price} onChange={e => setEditData({ ...editData, price: e.target.value })}
                        placeholder="Prix *" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
                    </div>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer w-fit px-3 py-2 bg-secondary rounded-lg text-xs font-display font-bold hover:bg-secondary/70 transition-colors">
                    <Upload className="w-3 h-3" />
                    {uploading ? 'Envoi...' : 'Changer la photo'}
                    <input type="file" accept="image/*" className="hidden" onChange={e => e.target.files[0] && uploadImage(e.target.files[0], setEditData)} />
                  </label>
                  <div className="flex gap-2">
                    <button onClick={() => saveEdit(item.id)} className="flex items-center gap-1 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-display font-bold">
                      <Check className="w-3 h-3" /> Sauvegarder
                    </button>
                    <button onClick={() => setEditingId(null)} className="flex items-center gap-1 px-3 py-1.5 bg-secondary text-foreground rounded-lg text-xs font-display font-bold">
                      <X className="w-3 h-3" /> Annuler
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  {item.image && (
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-body font-semibold text-foreground">{item.name}</p>
                    {item.desc && <p className="text-xs text-muted-foreground mt-0.5 font-body">{item.desc}</p>}
                  </div>
                  <span className="font-display font-bold text-primary shrink-0">{item.price}</span>
                  <div className="flex gap-1 shrink-0">
                    <button onClick={() => { setEditingId(item.id); setEditData({ name: item.name, desc: item.desc || '', price: item.price, image: item.image || '', order: item.order || 0 }); }}
                      className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteItem(item.id)}
                      className="p-1.5 text-muted-foreground hover:text-destructive rounded-lg hover:bg-destructive/10 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {showAdd && (
            <div className="bg-card rounded-xl border-2 border-primary/30 p-4 space-y-3">
              <p className="font-display font-bold text-sm text-primary">Nouvelle carte star</p>
              {newItem.image && (
                <img src={newItem.image} alt="" className="w-24 h-24 object-cover rounded-lg" />
              )}
              <input value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                placeholder="Nom *" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
              <input value={newItem.desc} onChange={e => setNewItem({ ...newItem, desc: e.target.value })}
                placeholder="Description" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
              <input value={newItem.price} onChange={e => setNewItem({ ...newItem, price: e.target.value })}
                placeholder="Prix (ex: 12,50 €) *" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
              <label className="flex items-center gap-2 cursor-pointer w-fit px-3 py-2 bg-secondary rounded-lg text-xs font-display font-bold hover:bg-secondary/70 transition-colors">
                <Upload className="w-3 h-3" />
                {uploading ? 'Envoi...' : 'Ajouter une photo'}
                <input type="file" accept="image/*" className="hidden" onChange={e => e.target.files[0] && uploadImage(e.target.files[0], setNewItem)} />
              </label>
              <div className="flex gap-2">
                <button onClick={addItem} className="flex items-center gap-1 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-display font-bold">
                  <Check className="w-3 h-3" /> Ajouter
                </button>
                <button onClick={() => { setShowAdd(false); setNewItem(EMPTY); }} className="flex items-center gap-1 px-3 py-1.5 bg-secondary text-foreground rounded-lg text-xs font-display font-bold">
                  <X className="w-3 h-3" /> Annuler
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {!showAdd && (
        <button onClick={() => setShowAdd(true)}
          className="mt-4 flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground rounded-full font-display font-bold text-sm hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" /> Ajouter une carte star
        </button>
      )}
    </div>
  );
}