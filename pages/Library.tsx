import React, { useState } from 'react';
import { REMEDIES, EMOTIONAL_GROUPS } from '../constants';

const Library: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);

  const filteredRemedies = selectedGroup
    ? REMEDIES.filter(r => {
        const groupName = EMOTIONAL_GROUPS.find(g => g.id === selectedGroup)?.name;
        // Simple matching logic, in a real app we might link IDs directly
        // Since PDF names in group might differ slightly from Remedy list, we filter by checking inclusion
        const groupData = EMOTIONAL_GROUPS.find(g => g.id === selectedGroup);
        return groupData?.remedies.includes(r.originalName) || groupData?.remedies.includes(r.name);
      })
    : REMEDIES;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-serif font-bold text-natural-800 mb-4 text-center">
        Os 38 Florais de Bach
      </h1>
      <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
        Dr. Edward Bach classificou as essências em 7 grupos emocionais. Explore a lista abaixo para entender o propósito de cada flor.
      </p>

      {/* Group Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        <button
          onClick={() => setSelectedGroup(null)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selectedGroup === null
              ? 'bg-natural-800 text-white'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          Todos
        </button>
        {EMOTIONAL_GROUPS.map(group => (
          <button
            key={group.id}
            onClick={() => setSelectedGroup(group.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedGroup === group.id
                ? 'bg-lilac-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-lilac-50'
            }`}
          >
            {group.description}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRemedies.map((remedy) => (
          <div key={remedy.name} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100 flex flex-col">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-bold text-natural-800 font-serif">{remedy.name}</h3>
              <span className="text-xs font-semibold bg-leaf-50 text-leaf-700 px-2 py-1 rounded">
                {remedy.originalName}
              </span>
            </div>
            <p className="text-xs uppercase tracking-wide text-gray-400 mb-3 font-semibold">
              {remedy.group}
            </p>
            <p className="text-gray-600 text-sm flex-grow mb-4">
              {remedy.description}
            </p>
            <div className="flex flex-wrap gap-1 mt-auto">
              {remedy.keywords.map(kw => (
                <span key={kw} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                  #{kw}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Library;