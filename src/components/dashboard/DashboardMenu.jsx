import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';

const CATEGORIES = [
  { id: 'entrees', label: 'Entrées' },
  { id: 'salees', label: 'Crêpes Salées' },
  { id: 'sucrees', label: 'Crêpes Sucrées' },
  { id: 'salades', label: 'Salades' },
  { id: 'glaces', label: 'Glaces' },
  { id: 'boissons', label: 'Boissons' },
  { id: 'suggestions', label: 'Suggestions du Jour' },
];

const BOISSONS_SUBCATEGORIES = [
  { id: 'softs', label: 'Softs' },
  { id: 'bieres', label: 'Bières' },
  { id: 'cidres', label: 'Cidres' },
  { id: 'gins', label: 'Gins' },
  { id: 'cocktails_mocktails', label: 'Cocktails & Mocktails' },
  { id: 'rhums', label: 'Rhums' },
  { id: 'whiskys', label: 'Whiskys' },
  { id: 'liqueurs_amaretto', label: 'Liqueurs & Amaretto' },
  { id: 'vins_champagnes', label: 'Vins & Champagnes' },
  { id: 'boissons_chaudes', label: 'Boissons Chaudes' },
  { id: 'thes', label: 'Thés' },
  { id: 'infusions', label: 'Infusions' },
];

const EMPTY_ITEM = { name: '', desc: '', price: '', category: 'salees', available: true };

export default function DashboardMenu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('salees');
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState(EMPTY_ITEM);
  const [activeSubcategory, setActiveSubcategory] = useState('softs');

  const load = async () => {
    setLoading(true);
    const data = await base44.entities.MenuItem.list('created_date');
    setItems(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = activeCategory === 'boissons'
    ? items.filter(i => i.category === 'boissons' && i.subcategory === activeSubcategory)
    : items.filter(i => i.category === activeCategory);

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditData({ name: item.name, desc: item.desc || '', price: item.price, available: item.available !== false, subcategory: item.subcategory || '' });
  };

  const saveEdit = async (id) => {
    await base44.entities.MenuItem.update(id, editData);
    setEditingId(null);
    load();
  };

  const deleteItem = async (id) => {
    if (!confirm('Supprimer cet article ?')) return;
    await base44.entities.MenuItem.delete(id);
    load();
  };

  const addItem = async () => {
    if (!newItem.name || !newItem.price) return;
    const extra = activeCategory === 'boissons' ? { subcategory: activeSubcategory } : {};
    await base44.entities.MenuItem.create({ ...newItem, category: activeCategory, ...extra });
    setNewItem(EMPTY_ITEM);
    setShowAddForm(false);
    load();
  };

  return (
    <div>
      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map(cat => (
          <button key={cat.id} onClick={() => { setActiveCategory(cat.id); setShowAddForm(false); }}
            className={`px-4 py-2 rounded-full font-display text-xs font-bold transition-colors ${
              activeCategory === cat.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground hover:bg-secondary/70'
            }`}>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Boissons subcategory tabs */}
      {activeCategory === 'boissons' && (
        <div className="flex flex-wrap gap-2 mb-6">
          {BOISSONS_SUBCATEGORIES.map(sub => (
            <button key={sub.id} onClick={() => { setActiveSubcategory(sub.id); setShowAddForm(false); }}
              className={`px-3 py-1.5 rounded-full font-display text-xs font-bold transition-colors ${
                activeSubcategory === sub.id ? 'bg-accent text-accent-foreground' : 'bg-secondary/50 text-foreground hover:bg-secondary'
              }`}>
              {sub.label}
            </button>
          ))}
        </div>
      )}

      {/* Items list */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground font-body">Chargement...</div>
      ) : (
        <div className="space-y-2">
          {filtered.length === 0 && !showAddForm && (
            <div className="text-center py-12 text-muted-foreground font-body">Aucun article dans cette catégorie.</div>
          )}
          {filtered.map(item => (
            <div key={item.id} className="bg-card rounded-xl border border-border p-4">
              {editingId === item.id ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})}
                      placeholder="Nom" className="col-span-2 px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
                    <input value={editData.desc} onChange={e => setEditData({...editData, desc: e.target.value})}
                      placeholder="Description" className="col-span-2 px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
                    <input value={editData.price} onChange={e => setEditData({...editData, price: e.target.value})}
                      placeholder="Prix (ex: 12,50 €)" className="px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
                    <label className="flex items-center gap-2 text-sm font-body">
                      <input type="checkbox" checked={editData.available} onChange={e => setEditData({...editData, available: e.target.checked})} />
                      Disponible
                    </label>
                  </div>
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
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-body font-semibold text-foreground">{item.name}</span>
                      {item.available === false && (
                        <span className="text-xs px-2 py-0.5 bg-destructive/10 text-destructive rounded-full font-display">Indispo</span>
                      )}
                    </div>
                    {item.desc && <p className="text-xs text-muted-foreground mt-0.5 font-body">{item.desc}</p>}
                  </div>
                  <span className="font-display font-bold text-primary shrink-0">{item.price}</span>
                  <div className="flex gap-1 shrink-0">
                    <button onClick={() => startEdit(item)} className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteItem(item.id)} className="p-1.5 text-muted-foreground hover:text-destructive rounded-lg hover:bg-destructive/10 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Add form */}
          {showAddForm && (
            <div className="bg-card rounded-xl border-2 border-primary/30 p-4 space-y-3">
              <p className="font-display font-bold text-sm text-primary">Nouvel article</p>
              <input value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})}
                placeholder="Nom *" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
              <input value={newItem.desc} onChange={e => setNewItem({...newItem, desc: e.target.value})}
                placeholder="Description" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
              <input value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})}
                placeholder="Prix (ex: 12,50 €) *" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm font-body" />
              <div className="flex gap-2">
                <button onClick={addItem} className="flex items-center gap-1 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-display font-bold">
                  <Check className="w-3 h-3" /> Ajouter
                </button>
                <button onClick={() => setShowAddForm(false)} className="flex items-center gap-1 px-3 py-1.5 bg-secondary text-foreground rounded-lg text-xs font-display font-bold">
                  <X className="w-3 h-3" /> Annuler
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Add button */}
      {!showAddForm && (
        <button onClick={() => setShowAddForm(true)}
          className="mt-4 flex items-center gap-2 px-5 py-3 bg-primary text-primary-foreground rounded-full font-display font-bold text-sm hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" /> Ajouter un article
        </button>
      )}
    </div>
  );
}