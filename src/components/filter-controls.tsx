"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button";

type Filters = {
  gender: 'All' | 'Boy' | 'Girl' | 'Unisex';
  origin: string;
  letter: string;
};

type FilterControlsProps = {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  origins: string[];
  alphabet: string[];
};

export default function FilterControls({ filters, onFilterChange, origins, alphabet }: FilterControlsProps) {
  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-4 p-4 rounded-lg bg-card shadow-sm border">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select
          value={filters.gender}
          onValueChange={(value: 'All' | 'Boy' | 'Girl' | 'Unisex') => onFilterChange({ ...filters, gender: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select Gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Genders</SelectItem>
            <SelectItem value="Boy">Boy</SelectItem>
            <SelectItem value="Girl">Girl</SelectItem>
            <SelectItem value="Unisex">Unisex</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.origin}
          onValueChange={(value) => onFilterChange({ ...filters, origin: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select Origin" />
          </SelectTrigger>
          <SelectContent>
            {origins.map(origin => (
              <SelectItem key={origin} value={origin}>{origin}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1">
        {alphabet.map(letter => (
          <Button
            key={letter}
            variant={filters.letter === letter ? "default" : "outline"}
            size="sm"
            className="w-8 h-8 p-0 text-xs"
            onClick={() => onFilterChange({ ...filters, letter })}
          >
            {letter === 'All' ? 'All' : letter}
          </Button>
        ))}
      </div>
    </div>
  );
}
