import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import type { Horse } from '../types';

type AnimalComparedProps = {
  horses: Horse[];
  comparedHorseIds: string[];
};

export default function AnimalCompared({ horses, comparedHorseIds }: AnimalComparedProps) {
  const comparedHorses = comparedHorseIds
    .map((id) => horses.find((horse) => horse.id === id))
    .filter((horse): horse is Horse => Boolean(horse));

  if (comparedHorses.length === 0) {
    return null;
  }

  return (
    <Paper sx={{ width: '100%', maxWidth: 720, padding: 2, marginTop: 2 }}>
      <h2 style={{ marginTop: 0 }}>Compared Horses ({comparedHorses.length}/2)</h2>

      <TableContainer>
        <Table size="small" aria-label="compared horses table">
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Favourite Food</TableCell>
              <TableCell>Height</TableCell>
              <TableCell>Weight</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {comparedHorses.map((horse) => (
              <TableRow key={horse.id}>
                <TableCell>{horse.name ?? 'Unnamed'}</TableCell>
                <TableCell>{horse.profile?.favouriteFood ?? '-'}</TableCell>
                <TableCell>{horse.profile?.physical?.height ?? '-'}</TableCell>
                <TableCell>{horse.profile?.physical?.weight ?? '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
