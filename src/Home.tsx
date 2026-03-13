import { useEffect, useState } from 'react';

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
    favouriteFood: string;
    physical: {
      height: number;
      weight: number;
    };
  };
};

export default function Home() {
  const [horses, setHorses] = useState<Horse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const pageSize = 10;

  useEffect(() => {
    const fetchHorses = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/Horse`);
        if (!response.ok) {
          throw new Error(`API request failed with status ${response.status}`);
        }
        const data: Horse[] = await response.json();
        setHorses(data);
        setCurrentPage(0);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchHorses();
  }, []);

  const totalPages = Math.max(1, Math.ceil(horses.length / pageSize));
  const hasHorses = horses.length > 0;
  const startIndex = currentPage * pageSize;
  const currentPageHorses = horses.slice(startIndex, startIndex + pageSize);

  const handlePrev = () => {
    setCurrentPage((page) => Math.max(0, page - 1));
  };

  const handleNext = () => {
    setCurrentPage((page) => Math.min(totalPages - 1, page + 1));
  };

  return (
    <main>
      <h1>Horses</h1>
      {loading && <p>Loading horses...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {!loading && !error && horses.length === 0 && <p>No horses yet.</p>}

      {hasHorses && (
        <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button variant="contained" onClick={handlePrev} disabled={currentPage === 0}>
            Prev
          </Button>

          <span>
            Page {currentPage + 1} of {totalPages} ({pageSize} per page)
          </span>

          <Button variant="contained" onClick={handleNext} disabled={currentPage >= totalPages - 1}>
            Next
          </Button>
        </div>
      )}

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {currentPageHorses.length > 0 ? (
              currentPageHorses.map((horse) => (
                <TableRow key={horse.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell component="th" scope="row">
                    {horse.name}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell component="th" scope="row">
                  No horse selected.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </main>
  );
}
