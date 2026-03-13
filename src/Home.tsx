import { useEffect, useState, useCallback, useMemo } from 'react';

import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

export type Horse = {
  id: string;
  name: string;
  profile: {
    favouriteFood?: string;
    physical?: {
      height?: number;
      weight?: number;
    };
  };
};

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
        <TableContainer component={Paper} sx={{ width: '100%', maxWidth: 700 }}>
          <div style={{ margin: 12, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <h2 style={{ margin: 0 }}>Horses (400kg or more)</h2>

            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Button variant="contained" onClick={handleHorsePrev} disabled={horsesPage === 0}>
                Prev
              </Button>

              <span>
                Page {horsesPage + 1} of {totalHorsePages} ({pageSize} per page)
              </span>

              <Button variant="contained" onClick={handleHorseNext} disabled={horsesPage >= totalHorsePages - 1}>
                Next
              </Button>
            </div>
          </div>

          <Table sx={{ minWidth: 650 }} size="small" aria-label="horses table">
            <TableBody>
              {horsesOnPage.length > 0 ? (
                horsesOnPage.flatMap((horse) => {
                  const isExpanded = expandedHorseId === horse.id;

                  return [
                    <TableRow key={`${horse.id}-main`}>
                      <TableCell
                        component="th"
                        scope="row"
                        sx={{ cursor: 'pointer', fontWeight: 600 }}
                        onClick={() => toggle(horse.id)}
                      >
                        {horse.name ?? '-'} {isExpanded ? '▾' : '▸'}
                      </TableCell>
                    </TableRow>,
                    isExpanded && (
                      <TableRow key={`${horse.id}-detail`}>
                        <TableCell sx={{ paddingY: 0 }}>
                          <Table size="small" aria-label="horse detail table" sx={{ width: '100%' }}>
                            <TableHead>
                              <TableRow>
                                <TableCell>Favourite Food</TableCell>
                                <TableCell>Height</TableCell>
                                <TableCell>Weight</TableCell>
                              </TableRow>
                            </TableHead>

                            <TableBody>
                              <TableRow>
                                <TableCell>{horse.profile?.favouriteFood ?? '-'}</TableCell>
                                <TableCell>{horse.profile?.physical?.height ?? '-'}</TableCell>
                                <TableCell>{horse.profile?.physical?.weight ?? '-'}</TableCell>
                              </TableRow>
                            </TableBody>
                          </Table>
                        </TableCell>
                      </TableRow>
                    ),
                  ];
                })
              ) : (
                <TableRow>
                  <TableCell component="th" scope="row">
                    No horses on this page.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TableContainer component={Paper} sx={{ width: '100%', maxWidth: 700 }}>
          <div style={{ margin: 12, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <h2 style={{ margin: 0 }}>Ponies (less than 400kg)</h2>

            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Button variant="contained" onClick={handlePonyPrev} disabled={poniesPage === 0}>
                Prev
              </Button>

              <span>
                Page {poniesPage + 1} of {totalPonyPages} ({pageSize} per page)
              </span>

              <Button variant="contained" onClick={handlePonyNext} disabled={poniesPage >= totalPonyPages - 1}>
                Next
              </Button>
            </div>
          </div>

          <Table sx={{ minWidth: 650 }} size="small" aria-label="ponies table">
            <TableBody>
              {poniesOnPage.length > 0 ? (
                poniesOnPage.flatMap((horse) => {
                  const isExpanded = expandedHorseId === horse.id;

                  return [
                    <TableRow key={`${horse.id}-main`}>
                      <TableCell
                        component="th"
                        scope="row"
                        sx={{ cursor: 'pointer', fontWeight: 600 }}
                        onClick={() => toggle(horse.id)}
                      >
                        {horse.name ?? '-'} {isExpanded ? '▾' : '▸'}
                      </TableCell>
                    </TableRow>,
                    isExpanded && (
                      <TableRow key={`${horse.id}-detail`}>
                        <TableCell sx={{ paddingY: 0 }}>
                          <Table size="small" aria-label="pony detail table" sx={{ width: '100%' }}>
                            <TableHead>
                              <TableRow>
                                <TableCell>Favourite Food</TableCell>
                                <TableCell>Height</TableCell>
                                <TableCell>Weight</TableCell>
                              </TableRow>
                            </TableHead>

                            <TableBody>
                              <TableRow>
                                <TableCell>{horse.profile?.favouriteFood ?? '-'}</TableCell>
                                <TableCell>{horse.profile?.physical?.height ?? '-'}</TableCell>
                                <TableCell>{horse.profile?.physical?.weight ?? '-'}</TableCell>
                              </TableRow>
                            </TableBody>
                          </Table>
                        </TableCell>
                      </TableRow>
                    ),
                  ];
                })
              ) : (
                <TableRow>
                  <TableCell component="th" scope="row">
                    No ponies on this page.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </main>
  );
}
