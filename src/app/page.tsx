"use client";

import { useState, useEffect, useMemo, useCallback, useTransition } from 'react';
import type { BabyName } from '@/lib/baby-names';
import { babyNames } from '@/lib/baby-names';
import NameCard from '@/components/name-card';
import FilterControls from '@/components/filter-controls';
import Header from '@/components/header';
import { Button } from '@/components/ui/button';
import { RefreshCw, Wand2 } from 'lucide-react';
import { generateName } from '@/ai/flows/generate-name-flow';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

type Filters = {
  gender: 'All' | 'Boy' | 'Girl' | 'Unisex';
  origin: string;
  letter: string;
};

export default function Home() {
  const [currentName, setCurrentName] = useState<BabyName | null>(null);
  const [dislikedNames, setDislikedNames] = useState<string[]>([]);
  const [filters, setFilters] = useState<Filters>({
    gender: 'All',
    origin: 'All',
    letter: 'All',
  });
  const [isGenerating, startTransition] = useTransition();

  const origins = useMemo(() => ['All', 'Any', ...Array.from(new Set(babyNames.map(n => n.origin)))], []);
  const alphabet = useMemo(() => ['All', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')], []);
  
  const getFallbackName = useCallback(() => {
    let filtered = babyNames;

    if (filters.gender !== 'All') {
      filtered = filtered.filter(n => n.gender === filters.gender);
    }
    if (filters.origin !== 'All' && filters.origin !== 'Any') {
      filtered = filtered.filter(n => n.origin === filters.origin);
    }
    if (filters.letter !== 'All') {
      filtered = filtered.filter(n => n.name.startsWith(filters.letter));
    }

    const availableNames = filtered.filter(n => !dislikedNames.includes(n.name));
    
    if (availableNames.length > 0) {
      const randomIndex = Math.floor(Math.random() * availableNames.length);
      return availableNames[randomIndex];
    }
    
    // If no names match filters, try again from the full list but filtered by letter if specified
    if (filters.letter !== 'All') {
        const letterFiltered = babyNames.filter(n => n.name.startsWith(filters.letter));
        if (letterFiltered.length > 0) {
            const randomIndex = Math.floor(Math.random() * letterFiltered.length);
            return letterFiltered[randomIndex];
        }
    }

    // If still no names, return a random one from the full list
    const fallbackIndex = Math.floor(Math.random() * babyNames.length);
    return babyNames[fallbackIndex];
  }, [filters, dislikedNames]);


  const getNewName = useCallback(() => {
    startTransition(async () => {
      try {
        const result = await generateName({
          gender: filters.gender,
          origin: filters.origin,
          startsWith: filters.letter,
          dislikedNames: dislikedNames,
        });

        if (result && result.name) {
          setCurrentName(result);
          setDislikedNames(prev => [...prev, result.name]);
        } else {
          throw new Error("AI did not return a valid name.");
        }
      } catch (error) {
        console.error("Failed to generate name, using fallback:", error);
        const fallbackName = getFallbackName();
        setCurrentName(fallbackName);
        if (fallbackName) {
            setDislikedNames(prev => [...prev, fallbackName.name]);
        }
      }
    });
  }, [filters, dislikedNames, getFallbackName]);
  
  // This effect runs when the component mounts for the first time.
  useEffect(() => {
    getNewName();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // This effect runs whenever the filters change.
  useEffect(() => {
    getNewName();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);


  useEffect(() => {
    if (currentName) {
      document.title = `${currentName.name} | Namezy`;
    } else {
      document.title = 'Namezy - Find The Perfect Baby Name';
    }
  }, [currentName]);

  const handleFilterChange = (newFilters: Filters) => {
    setFilters(newFilters);
    // Reset disliked names when filters change to get fresh results
    setDislikedNames([]); 
  };
  
  const handleRefresh = () => {
    getNewName();
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-8 text-center">
        <FilterControls
          filters={filters}
          onFilterChange={handleFilterChange}
          origins={origins}
          alphabet={alphabet}
        />

        <div className="w-full max-w-md my-8">
            {isGenerating ? (
              <div className="animate-fade-in">
                <Card className="w-full max-w-md mx-auto shadow-lg border-2">
                  <CardHeader className="text-center">
                    <Skeleton className="h-12 w-3/4 mx-auto" />
                  </CardHeader>
                  <CardContent className="text-center space-y-4">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-4/5 mx-auto" />
                    <div className="flex justify-center gap-2 pt-2">
                      <Skeleton className="h-6 w-16" />
                      <Skeleton className="h-6 w-20" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : currentName ? (
              <NameCard key={currentName.name} nameData={currentName} />
            ) : (
              <div className="flex flex-col items-center justify-center h-64 bg-card border rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-card-foreground">No Names Found</h2>
                <p className="text-muted-foreground mt-2">Try adjusting your filters or generating a new name.</p>
              </div>
            )}
        </div>

      </main>

      <Button
        aria-label="Next Name"
        onClick={handleRefresh}
        disabled={isGenerating}
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 h-16 w-16 rounded-full shadow-2xl"
        size="icon"
      >
        {isGenerating ? <Wand2 className="h-8 w-8 animate-pulse" /> : <RefreshCw className="h-8 w-8" />}
      </Button>
      
    </div>
  );
}
