import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardMenu from '../components/dashboard/DashboardMenu';
import DashboardGallery from '../components/dashboard/DashboardGallery';
import DashboardCustomCrepe from '../components/dashboard/DashboardCustomCrepe';
import DashboardMenuStars from '../components/dashboard/DashboardMenuStars';

const tabs = [
  { id: 'menu', label: 'La Carte' },
  { id: 'crepes', label: 'Crêpes Composables' },
  { id: 'stars', label: 'Stars du Menu' },
  { id: 'galerie', label: 'Galerie' },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('menu');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src="https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/b049ff893_VITRINES_Plandetravail1.png"
            alt="Logo"
            className="h-10 w-10 object-contain brightness-0 invert"
          />
          <div>
            <h1 className="font-display font-black text-lg leading-none">Dashboard</h1>
            <p className="text-primary-foreground/60 text-xs font-body mt-0.5">La Crêpe à Papa</p>
          </div>
        </div>
        <a href="/" className="text-primary-foreground/70 hover:text-primary-foreground text-sm font-display transition-colors">
          ← Voir le site
        </a>
      </div>

      {/* Tabs */}
      <div className="border-b border-border bg-card">
        <div className="max-w-5xl mx-auto px-6 flex gap-1 pt-3">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2.5 font-display text-sm font-bold rounded-t-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-background border border-b-0 border-border text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        {activeTab === 'menu' && <DashboardMenu />}
        {activeTab === 'crepes' && <DashboardCustomCrepe />}
        {activeTab === 'stars' && <DashboardMenuStars />}
        {activeTab === 'galerie' && <DashboardGallery />}
      </div>
    </div>
  );
}