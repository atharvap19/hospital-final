import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const galleryItems = [
  { id: 1, title: 'Hospital Building', category: 'Infrastructure', color: 'from-blue-400 to-blue-600', emoji: '🏥' },
  { id: 2, title: 'Operating Theatre', category: 'Facilities', color: 'from-green-400 to-green-600', emoji: '🔬' },
  { id: 3, title: 'ICU Ward', category: 'Facilities', color: 'from-red-400 to-red-600', emoji: '💊' },
  { id: 4, title: 'Radiology Lab', category: 'Equipment', color: 'from-purple-400 to-purple-600', emoji: '📷' },
  { id: 5, title: 'Reception Area', category: 'Infrastructure', color: 'from-yellow-400 to-orange-500', emoji: '🏢' },
  { id: 6, title: 'Medical Staff', category: 'Staff', color: 'from-teal-400 to-teal-600', emoji: '👨‍⚕️' },
  { id: 7, title: 'Pathology Lab', category: 'Equipment', color: 'from-indigo-400 to-indigo-600', emoji: '🧪' },
  { id: 8, title: 'Pharmacy', category: 'Facilities', color: 'from-pink-400 to-pink-600', emoji: '💉' },
  { id: 9, title: 'Pediatric Ward', category: 'Facilities', color: 'from-cyan-400 to-cyan-600', emoji: '👶' },
  { id: 10, title: 'Patient Rooms', category: 'Infrastructure', color: 'from-lime-400 to-lime-600', emoji: '🛏️' },
  { id: 11, title: 'Nursing Staff', category: 'Staff', color: 'from-rose-400 to-rose-600', emoji: '👩‍⚕️' },
  { id: 12, title: 'Ambulance', category: 'Equipment', color: 'from-amber-400 to-amber-600', emoji: '🚑' },
];

const categories = ['All', 'Infrastructure', 'Facilities', 'Equipment', 'Staff'];

function Gallery() {
  const [selected, setSelected] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ? galleryItems : galleryItems.filter(i => i.category === activeCategory);

  return (
    <div className="pt-20 min-h-screen">
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-14">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Gallery</h1>
          <p className="text-blue-200 mt-2">A look inside our facilities and infrastructure</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(item => (
            <div
              key={item.id}
              className="relative group cursor-pointer rounded-xl overflow-hidden aspect-square"
              onClick={() => setSelected(item)}
            >
              <div className={`w-full h-full bg-gradient-to-br ${item.color} flex flex-col items-center justify-center`}>
                <span className="text-6xl">{item.emoji}</span>
                <span className="text-white font-medium mt-3 text-sm">{item.title}</span>
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <ZoomIn className="text-white" size={32} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="relative max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <button className="absolute -top-10 right-0 text-white hover:text-gray-300" onClick={() => setSelected(null)}>
              <X size={28} />
            </button>
            <div className={`w-full aspect-square bg-gradient-to-br ${selected.color} rounded-2xl flex flex-col items-center justify-center`}>
              <span className="text-8xl">{selected.emoji}</span>
              <h3 className="text-white text-xl font-bold mt-4">{selected.title}</h3>
              <span className="text-white/70 text-sm mt-1">{selected.category}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
