import { useEffect, useState, useCallback, useMemo } from 'react';

import AnimalTable from './components/AnimalTable';
import type { Horse } from './types';

export default function Home() {
  const [horses, setHorses] = useState<Horse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [horsesPage, setHorsesPage] = useState(0);
  const [poniesPage, setPoniesPage] = useState(0);
  const [expandedHorseId, setExpandedHorseId] = useState<string | null>(null);

  const pageSize = 10;

  useEffect(() => {
    const fetchHorses = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/Horse`);
        if (!response.ok) throw new Error(`API request failed with status ${response.status}`);
        const data: Horse[] = await response.json();
        setHorses(data);
        setHorsesPage(0);
        setPoniesPage(0);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };
    fetchHorses();
  }, []);

  const horseAnimals = useMemo(() => horses.filter((horse) => (horse.profile?.physical?.weight ?? 0) >= 400), [horses]);
  const ponyAnimals = useMemo(() => horses.filter((horse) => (horse.profile?.physical?.weight ?? 0) < 400), [horses]);

  const totalHorsePages = useMemo(() => Math.max(1, Math.ceil(horseAnimals.length / pageSize)), [horseAnimals.length]);
  const totalPonyPages = useMemo(() => Math.max(1, Math.ceil(ponyAnimals.length / pageSize)), [ponyAnimals.length]);

  const horsesOnPage = useMemo(() => {
    const startIndex = horsesPage * pageSize;

    return horseAnimals.slice(startIndex, startIndex + pageSize);
  }, [horseAnimals, horsesPage]);

  const poniesOnPage = useMemo(() => {
    const startIndex = poniesPage * pageSize;

    return ponyAnimals.slice(startIndex, startIndex + pageSize);
  }, [ponyAnimals, poniesPage]);

  const hasHorses = useMemo(() => horses.length > 0, [horses.length]);

  const handleHorsePrev = useCallback(() => setHorsesPage((page) => Math.max(0, page - 1)), []);
  const handleHorseNext = useCallback(
    () => setHorsesPage((page) => Math.min(totalHorsePages - 1, page + 1)),
    [totalHorsePages],
  );
  const handlePonyPrev = useCallback(() => setPoniesPage((page) => Math.max(0, page - 1)), []);
  const handlePonyNext = useCallback(
    () => setPoniesPage((page) => Math.min(totalPonyPages - 1, page + 1)),
    [totalPonyPages],
  );
  const toggle = useCallback((id: string) => setExpandedHorseId((current) => (current === id ? null : id)), []);

  return (
    <main>
      <h1>Horses</h1>
      {loading && <p>Loading horses...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {!loading && !error && !hasHorses && <p>No horses yet.</p>}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <AnimalTable
          type="horse"
          animals={horsesOnPage}
          page={horsesPage}
          totalPages={totalHorsePages}
          pageSize={pageSize}
          expandedId={expandedHorseId}
          onPrev={handleHorsePrev}
          onNext={handleHorseNext}
          onToggle={toggle}
        />

        <AnimalTable
          type="pony"
          animals={poniesOnPage}
          page={poniesPage}
          totalPages={totalPonyPages}
          pageSize={pageSize}
          expandedId={expandedHorseId}
          onPrev={handlePonyPrev}
          onNext={handlePonyNext}
          onToggle={toggle}
        />
      </div>
    </main>
  );
}
