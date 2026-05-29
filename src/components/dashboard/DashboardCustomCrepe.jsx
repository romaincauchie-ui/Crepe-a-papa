import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';

export default function DashboardCustomCrepe() {
  const [crepes, setCrepes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCrepe, setNewCrepe] = useState({
    type: 'sucree',
    basePrice: '',
    dough: '',
    bases: [{ name: '', price: '' }],
    supplements: [{ category: '', price: '', items: '' }],
    available: true,
  });
  const [expandedId, setExpandedId] = useState(null);

  const load = async () => {
    setLoading(true);
    const data = await base44.entities.CustomCrepe.list('created_date');
    setCrepes(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const startEdit = (crepe) => {
    setEditingId(crepe.id);
    setEditData({
      type: crepe.type,
      basePrice: crepe.basePrice,
      dough: crepe.dough,
      bases: crepe.bases && crepe.bases.length > 0 ? [...crepe.bases] : [{ name: '', price: '' }],
      supplements: crepe.supplements && crepe.supplements.length > 0 ? [...crepe.supplements] : [{ category: '', price: '', items: '' }],
      available: crepe.available !== false,
    });
  };

  const updateBase = (idx, field, value) => {
    const newBases = [...editData.bases];
    newBases[idx] = { ...newBases[idx], [field]: value };
    setEditData({ ...editData, bases: newBases });
  };

  const addBase = () => {
    setEditData({ ...editData, bases: [...editData.bases, { name: '', price: '' }] });
  };

  const removeBase = (idx) => {
    setEditData({ ...editData, bases: editData.bases.filter((_, i) => i !== idx) });
  };

  const updateSupplement = (idx, field, value) => {
    const newSupps = [...editData.supplements];
    newSupps[idx] = { ...newSupps[idx], [field]: value };
    setEditData({ ...editData, supplements: newSupps });
  };

  const addSupplement = () => {
    setEditData({ ...editData, supplements: [...editData.supplements, { category: '', price: '', items: '' }] });
  };

  const removeSupplement = (idx) => {
    setEditData({ ...editData, supplements: editData.supplements.filter((_, i) => i !== idx) });
  };

  const updateNewBase = (idx, field, value) => {
    const newBases = [...newCrepe.bases];
    newBases[idx] = { ...newBases[idx], [field]: value };
    setNewCrepe({ ...newCrepe, bases: newBases });
  };

  const addNewBase = () => {
    setNewCrepe({ ...newCrepe, bases: [...newCrepe.bases, { name: '', price: '' }] });
  };

  const removeNewBase = (idx) => {
    setNewCrepe({ ...newCrepe, bases: newCrepe.bases.filter((_, i) => i !== idx) });
  };

  const updateNewSupplement = (idx, field, value) => {
    const newSupps = [...newCrepe.supplements];
    newSupps[idx] = { ...newSupps[idx], [field]: value };
    setNewCrepe({ ...newCrepe, supplements: newSupps });
  };

  const addNewSupplement = () => {
    setNewCrepe({ ...newCrepe, supplements: [...newCrepe.supplements, { category: '', price: '', items: '' }] });
  };

  const removeNewSupplement = (idx) => {
    setNewCrepe({ ...newCrepe, supplements: newCrepe.supplements.filter((_, i) => i !== idx) });
  };

  const saveEdit = async (id) => {
    await base44.entities.CustomCrepe.update(id, editData);
    setEditingId(null);
    load();
  };

  const deleteCrepe = async (id) => {
    if (!confirm('Supprimer cette crêpe composable ?')) return;
    await base44.entities.CustomCrepe.delete(id);
    load();
  };

  const addCrepe = async () => {
    if (!newCrepe.basePrice || !newCrepe.dough) return;
    await base44.entities.CustomCrepe.create(newCrepe);
    setNewCrepe({
      type: 'sucree',
      basePrice: '',
      dough: '',
      bases: [{ name: '', price: '' }],
      supplements: [{ category: '', price: '', items: '' }],
      available: true,
    });
    setShowAddForm(false);
    load();
  };

  return (
    <div>
      {loading ? (
        <div className="text-center py-12 text-muted-foreground font-body">Chargement...</div>
      ) : (
        <div className="space-y-4">
          {crepes.length === 0 && !showAddForm && (
            <div className="text-center py-12 text-muted-foreground font-body">Aucune crêpe composable.</div>
          )}
          {crepes.map(crepe => (
            <div key={crepe.id} className="bg-card rounded-xl border border-border p-4">
              {editingId === crepe.id ? (
                <div className="space-y-4 mt-4">
                  <div className="grid grid-cols-3 gap-3">
                    <select value={editData.type} onChange={e => setEditData({...editData, type: e.target.value})} className="col-span-1 px-3 py-2 rounded-lg border border-border bg-background text-sm font-body">
                      <option value="sucree">Sucrée</option>
                      <option value="salee">Salée</option>
                    </select>
                    <input value={editData.basePrice} onChange={e => setEditData({...editData, basePrice: e.target.value})} placeholder="Prix de base (ex: 5,50€)" className="col-span-1 px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
                    <label className="flex items-center gap-2 text-sm font-body"><input type="checkbox" checked={editData.available} onChange={e => setEditData({...editData, available: e.target.checked})} /> Disponible</label>
                  </div>
                  <div>
                    <label className="text-xs font-display font-bold text-primary mb-2 block">PÂTE</label>
                    <textarea value={editData.dough} onChange={e => setEditData({...editData, dough: e.target.value})} placeholder="Description de la pâte" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-body h-16" />
                  </div>
                  <div>
                    <label className="text-xs font-display font-bold text-primary mb-2 block">BASES</label>
                    {editData.bases.map((base, idx) => (
                      <div key={idx} className="flex gap-2 mb-2">
                        <input value={base.name} onChange={e => updateBase(idx, 'name', e.target.value)} placeholder="Nom" className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-xs font-body" />
                        <input value={base.price} onChange={e => updateBase(idx, 'price', e.target.value)} placeholder="Prix (ex: +0,50€)" className="w-24 px-3 py-2 rounded-lg border border-border bg-background text-xs font-body" />
                        <button onClick={() => removeBase(idx)} className="p-1.5 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"><Trash2 className="w-3 h-3" /></button>
                      </div>
                    ))}
                    <button onClick={addBase} className="text-xs font-display font-bold text-primary hover:underline mt-1">+ Ajouter base</button>
                  </div>
                  <div>
                    <label className="text-xs font-display font-bold text-primary mb-2 block">SUPPLÉMENTS</label>
                    {editData.supplements.map((supp, idx) => (
                      <div key={idx} className="space-y-1 mb-3 pb-3 border-b border-border/50">
                        <input value={supp.category} onChange={e => updateSupplement(idx, 'category', e.target.value)} placeholder="Catégorie (ex: Fruits)" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-xs font-body" />
                        <input value={supp.price} onChange={e => updateSupplement(idx, 'price', e.target.value)} placeholder="Prix (ex: +0,80€)" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-xs font-body" />
                        <textarea value={supp.items} onChange={e => updateSupplement(idx, 'items', e.target.value)} placeholder="Items (ex: Banane, Fraise, Chocolat, ...)" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-xs font-body h-12" />
                        <button onClick={() => removeSupplement(idx)} className="flex items-center gap-1 text-destructive hover:bg-destructive/10 px-2 py-1 rounded text-xs font-display"><Trash2 className="w-3 h-3" /> Supprimer</button>
                      </div>
                    ))}
                    <button onClick={addSupplement} className="text-xs font-display font-bold text-primary hover:underline">+ Ajouter supplément</button>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button onClick={() => saveEdit(crepe.id)} className="flex items-center gap-1 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-display font-bold"><Check className="w-3 h-3" /> Sauvegarder</button>
                    <button onClick={() => setEditingId(null)} className="flex items-center gap-1 px-3 py-1.5 bg-secondary text-foreground rounded-lg text-xs font-display font-bold"><X className="w-3 h-3" /> Annuler</button>
                  </div>
                </div>
              ) : (
                <div>
                      <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-body font-semibold text-foreground">
                          Compose ta Crêpe {crepe.type === 'sucree' ? 'Sucrée' : 'Salée'}
                        </span>
                        {crepe.available === false && (
                          <span className="text-xs px-2 py-0.5 bg-destructive/10 text-destructive rounded-full font-display">Indispo</span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 font-body">À partir de {crepe.basePrice}</p>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button onClick={() => startEdit(crepe)} className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => deleteCrepe(crepe.id)} className="p-1.5 text-muted-foreground hover:text-destructive rounded-lg hover:bg-destructive/10 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {showAddForm && (
            <div className="bg-card rounded-xl border-2 border-primary/30 p-4 space-y-4">
              <p className="font-display font-bold text-sm text-primary">Nouvelle crêpe composable</p>
              <div className="grid grid-cols-2 gap-3">
                <select value={newCrepe.type} onChange={e => setNewCrepe({...newCrepe, type: e.target.value})} className="px-3 py-2 rounded-lg border border-border bg-background text-sm font-body">
                  <option value="sucree">Sucrée</option>
                  <option value="salee">Salée</option>
                </select>
                <input value={newCrepe.basePrice} onChange={e => setNewCrepe({...newCrepe, basePrice: e.target.value})} placeholder="Prix de base (ex: 5,50€) *" className="px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
              </div>
              <div>
                <label className="text-xs font-display font-bold text-primary mb-2 block">PÂTE</label>
                <textarea value={newCrepe.dough} onChange={e => setNewCrepe({...newCrepe, dough: e.target.value})} placeholder="Description de la pâte *" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-body h-16" />
              </div>
              <div>
                <label className="text-xs font-display font-bold text-primary mb-2 block">BASES</label>
                {newCrepe.bases.map((base, idx) => (
                  <div key={idx} className="flex gap-2 mb-2">
                    <input value={base.name} onChange={e => updateNewBase(idx, 'name', e.target.value)} placeholder="Nom" className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-xs font-body" />
                    <input value={base.price} onChange={e => updateNewBase(idx, 'price', e.target.value)} placeholder="Prix (ex: +0,50€)" className="w-24 px-3 py-2 rounded-lg border border-border bg-background text-xs font-body" />
                    <button onClick={() => removeNewBase(idx)} className="p-1.5 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"><Trash2 className="w-3 h-3" /></button>
                  </div>
                ))}
                <button onClick={addNewBase} className="text-xs font-display font-bold text-primary hover:underline mt-1">+ Ajouter base</button>
              </div>
              <div>
                <label className="text-xs font-display font-bold text-primary mb-2 block">SUPPLÉMENTS</label>
                {newCrepe.supplements.map((supp, idx) => (
                  <div key={idx} className="space-y-1 mb-3 pb-3 border-b border-border/50">
                    <input value={supp.category} onChange={e => updateNewSupplement(idx, 'category', e.target.value)} placeholder="Catégorie (ex: Fruits)" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-xs font-body" />
                    <input value={supp.price} onChange={e => updateNewSupplement(idx, 'price', e.target.value)} placeholder="Prix (ex: +0,80€)" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-xs font-body" />
                    <textarea value={supp.items} onChange={e => updateNewSupplement(idx, 'items', e.target.value)} placeholder="Items (ex: Banane, Fraise, Chocolat, ...)" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-xs font-body h-12" />
                    <button onClick={() => removeNewSupplement(idx)} className="flex items-center gap-1 text-destructive hover:bg-destructive/10 px-2 py-1 rounded text-xs font-display"><Trash2 className="w-3 h-3" /> Supprimer</button>
                  </div>
                ))}
                <button onClick={addNewSupplement} className="text-xs font-display font-bold text-primary hover:underline">+ Ajouter supplément</button>
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={addCrepe} className="flex items-center gap-1 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-display font-bold"><Check className="w-3 h-3" /> Ajouter</button>
                <button onClick={() => setShowAddForm(false)} className="flex items-center gap-1 px-3 py-1.5 bg-secondary text-foreground rounded-lg text-xs font-display font-bold"><X className="w-3 h-3" /> Annuler</button>
              </div>
            </div>
          )}
        </div>
      )}

      {!showAddForm && (
        <button onClick={() => setShowAddForm(true)}
          className="mt-4 flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground rounded-full font-display font-bold text-sm hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" /> Ajouter une crêpe composable
        </button>
      )}
    </div>
  );
}