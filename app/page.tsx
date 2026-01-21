"use client"
import { useEffect } from 'react';
import boxesData from '../src/data/boxes.json';

// Enable dark mode by default
if (typeof window !== 'undefined') {
  document.documentElement.classList.add('dark');
}

interface Card {
  name: string;
  price: number;
  rarity: string;
  imageUrl: string;
  cardmarketId?: string;
}

interface Box {
  id: number;
  name: string;
  language: string;
  price: number;
  imageUrl: string;
  cardmarketProductId?: string;
  topCards: Card[];
}

const PokemonBoxManager = () => {
  const boxes: Box[] = boxesData.boxes;

  const getLanguageFlag = (lang: string) => {
    const flags = {
      'ES': '🇪🇸',
      'EN': '🇬🇧',
      'JP': '🇯🇵',
      'FR': '🇫🇷',
      'DE': '🇩🇪',
      'IT': '🇮🇹',
      'KR': '🇰🇷'
    } as const;
    return flags[lang as keyof typeof flags] || '🌍';
  };

  const calculateTotalValue = (cards: Card[]) => {
    return cards.reduce((sum, card) => sum + (card.price || 0), 0);
  };

  const openImage = (e: React.MouseEvent, imageUrl: string) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(imageUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4 transition-colors duration-300">
      <div className="w-full max-w-5xl mx-auto">
        <div className="sticky top-0 z-10 bg-gray-900/80 backdrop-blur-sm p-4 mb-6 shadow-lg rounded-lg">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 text-center">
            LUDOPATIA A LO LOCO
          </h1>
        </div>
        
        <div className="space-y-8">
          {boxes.map((box) => (
            <div key={box.id} className="bg-gray-800/80 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden border border-gray-700/50 transition-all duration-300 hover:border-blue-500/50">
              <div className="relative group">
                <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                  <img 
                    src={box.imageUrl} 
                    alt={box.name}
                    className="w-full h-64 md:h-80 lg:h-96 object-contain transition-all duration-300 bg-gray-900/50 p-6"
                    onClick={(e) => openImage(e, box.imageUrl)}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/300x400?text=No+Image';
                    }}
                  />
                </div>
                <div className="absolute top-3 right-3 bg-gray-900/80 backdrop-blur-sm rounded-full p-2 shadow-lg">
                  <span className="text-2xl">{getLanguageFlag(box.language)}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <h2 className="text-xl font-bold text-white">{box.name}</h2>
                </div>
              </div>
              
              <div className="p-6 lg:p-8">
                <div className="flex justify-between items-center mb-4 p-3 bg-gray-700/50 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-400">Precio de la caja</p>
                    <p className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                      {box.price?.toFixed(2) || '0.00'}€
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">Valor top 8 cartas</p>
                    <p className="text-lg font-semibold text-white">
                      {calculateTotalValue(box.topCards).toFixed(2)}€
                    </p>
                  </div>
                </div>
                
                <div className="mt-5">
                  <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Mejores Cartas</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {box.topCards.map((card, index) => (
                      <div 
                        key={index} 
                        className="flex flex-col p-3 bg-gray-700/40 rounded-lg hover:bg-gray-700/70 transition-all duration-200 group/card backdrop-blur-sm h-full"
                      >
                        <div className="flex-1 flex flex-col">
                          <div className="relative w-full aspect-[2/3] overflow-hidden rounded-lg border border-gray-600/50 group-hover/card:border-blue-400 transition-all duration-200 shadow-lg hover:shadow-blue-500/20 mb-2 bg-gray-900/20">
                            <img 
                              src={card.imageUrl} 
                              alt={card.name}
                              className="w-full h-full object-cover"
                              onClick={(e) => openImage(e, card.imageUrl)}
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = 'https://via.placeholder.com/200x280?text=No+Image';
                              }}
                            />
                          </div>
                          <div className="mt-2">
                            <div className="text-sm font-medium text-white group-hover/card:text-blue-300 transition-colors line-clamp-2 h-10">
                              {card.name}
                            </div>
                            <div className="mt-1 flex justify-between items-center">
                              <span className="text-xs text-gray-300">
                                {card.rarity}
                              </span>
                              <span className="text-sm font-bold text-white">
                                {(card.price || 0).toFixed(2)}€
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokemonBoxManager;