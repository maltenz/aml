import { useEffect, useState, useCallback, useMemo } from 'react';

import Typography from '@mui/material/Typography';

import AnimalAdd from './components/AnimalAdd';
import AnimalCompared from './components/AnimalCompared';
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

  const [comparedHorseIds, setComparedHorseIds] = useState<string[]>([]);

  const toggle = useCallback((id: string) => setExpandedHorseId((current) => (current === id ? null : id)), []);

  const handleCompare = useCallback((horse: Horse) => {
    setComparedHorseIds((prev) => {
      if (prev.includes(horse.id)) {
        return prev.filter((id) => id !== horse.id);
      }
      if (prev.length < 2) {
        return [...prev, horse.id];
      }
      return [prev[1], horse.id];
    });
  }, []);

  const handleEdit = useCallback(async (updatedHorse: Horse) => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/Horse/${updatedHorse.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedHorse),
      });
      if (!response.ok) {
        throw new Error(`Save failed: ${response.status}`);
      }
      let saved: Horse = updatedHorse;
      const contentType = response.headers.get('Content-Type') ?? '';
      if (contentType.includes('application/json')) {
        const parsed = await response.json();
        if (parsed && typeof parsed === 'object') {
          saved = parsed as Horse;
        }
      }
      setHorses((prev) => prev.map((horse) => (horse.id === updatedHorse.id ? saved : horse)));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown save error');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCreate = useCallback(async (newHorse: Horse) => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/Horse`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newHorse),
      });
      if (!response.ok) {
        throw new Error(`Create failed: ${response.status}`);
      }
      let created: Horse = newHorse;
      const contentType = response.headers.get('Content-Type') ?? '';
      if (contentType.includes('application/json')) {
        const parsed = await response.json();
        if (parsed && typeof parsed === 'object') {
          created = parsed as Horse;
        }
      }
      setHorses((prev) => [created, ...prev]);
      setError(null);
      setHorsesPage(0);
      setPoniesPage(0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown create error');
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <main>
      <Typography variant="h3" component="h1" gutterBottom sx={{ textAlign: 'center', margin: 5 }}>
        Horses
      </Typography>

      {loading && <Typography>Loading horses...</Typography>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {!loading && !error && !hasHorses && <p>No horses yet.</p>}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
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
          onSave={handleEdit}
          onCompare={handleCompare}
          comparedIds={comparedHorseIds}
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
          onSave={handleEdit}
          onCompare={handleCompare}
          comparedIds={comparedHorseIds}
        />

        <AnimalCompared horses={horses} comparedHorseIds={comparedHorseIds} />
        <AnimalAdd onCreate={handleCreate} />
      </div>
    </main>
  );
}
