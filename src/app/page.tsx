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

  const getNewName = useCallback(() => {
    startTransition(async () => {
      try {
        const result = await generateName({
          gender: filters.gender,
          origin: filters.origin,
          startsWith: filters.letter,
          dislikedNames: dislikedNames,
        });
        setCurrentName(result);
        setDislikedNames(prev => [...prev, result.name]);
      } catch (error) {
        console.error("Failed to generate name:", error);
        setCurrentName(null); // Or show an error state
      }
    });
  }, [filters, dislikedNames]);

  useEffect(() => {
    getNewName();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Get initial name on load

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
        
        <div className="w-full max-w-2xl mx-auto my-8 h-24 flex items-center justify-center border-2 border-dashed rounded-lg bg-card/50 text-muted-foreground">
          Banner Ad Placeholder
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
      
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-sm flex items-center justify-center border-t text-muted-foreground z-40 md:hidden">
        Sticky Ad Placeholder
      </div>
    </div>
  );
}

// We need to keep these components for the skeleton loader to work
const Card = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)} {...props} />
);
const CardHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
);
const CardContent = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("p-6 pt-0", className)} {...props} />
);
