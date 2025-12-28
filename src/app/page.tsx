"use client";

import { useState, useEffect, useMemo } from 'react';
import type { BabyName } from '@/lib/baby-names';
import { babyNames } from '@/lib/baby-names';
import NameCard from '@/components/name-card';
import FilterControls from '@/components/filter-controls';
import Header from '@/components/header';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

type Filters = {
  gender: 'All' | 'Boy' | 'Girl' | 'Unisex';
  origin: string;
  letter: string;
};

export default function Home() {
  const [currentName, setCurrentName] = useState<BabyName | null>(null);
  const [lastName, setLastName] = useState<BabyName | null>(null);
  const [filters, setFilters] = useState<Filters>({
    gender: 'All',
    origin: 'All',
    letter: 'All',
  });

  const origins = useMemo(() => ['All', ...Array.from(new Set(babyNames.map(n => n.origin)))], []);
  const alphabet = useMemo(() => ['All', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')], []);

  const filteredNames = useMemo(() => {
    return babyNames.filter(name => {
      const genderMatch = filters.gender === 'All' || name.gender === filters.gender;
      const originMatch = filters.origin === 'All' || name.origin === filters.origin;
      const letterMatch = filters.letter === 'All' || name.name.startsWith(filters.letter);
      return genderMatch && originMatch && letterMatch;
    });
  }, [filters]);

  const getNewName = () => {
    let potentialNames = filteredNames;
    
    // Avoid showing the same name twice in a row if there are other options
    if (potentialNames.length > 1 && lastName) {
      potentialNames = potentialNames.filter(n => n.name !== lastName.name);
    }
    
    if (potentialNames.length > 0) {
      const randomIndex = Math.floor(Math.random() * potentialNames.length);
      const newName = potentialNames[randomIndex];
      setLastName(currentName);
      setCurrentName(newName);
    } else {
      setLastName(currentName);
      setCurrentName(null); // No names match the filter
    }
  };

  useEffect(() => {
    getNewName();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredNames]);

  useEffect(() => {
    if (currentName) {
      document.title = `${currentName.name} | Namezy`;
    } else {
      document.title = 'Namezy - Find The Perfect Baby Name';
    }
  }, [currentName]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-8 text-center">
        <FilterControls
          filters={filters}
          onFilterChange={setFilters}
          origins={origins}
          alphabet={alphabet}
        />

        <div className="w-full max-w-md my-8">
            {currentName ? (
              <NameCard key={currentName.name} nameData={currentName} />
            ) : (
              <div className="flex flex-col items-center justify-center h-64 bg-card border rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-card-foreground">No Names Found</h2>
                <p className="text-muted-foreground mt-2">Try adjusting your filters.</p>
              </div>
            )}
        </div>
        
        <div className="w-full max-w-2xl mx-auto my-8 h-24 flex items-center justify-center border-2 border-dashed rounded-lg bg-card/50 text-muted-foreground">
          Banner Ad Placeholder
        </div>

      </main>

      <Button
        aria-label="Next Name"
        onClick={getNewName}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 h-16 w-16 rounded-full shadow-2xl"
        size="icon"
      >
        <RefreshCw className="h-8 w-8" />
      </Button>
      
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-sm flex items-center justify-center border-t text-muted-foreground z-40 md:hidden">
        Sticky Ad Placeholder
      </div>
    </div>
  );
}
