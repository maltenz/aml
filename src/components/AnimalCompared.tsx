import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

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
    <TableContainer component={Paper} sx={{ width: '100%', maxWidth: 700, marginTop: 2 }}>
      <div style={{ margin: 12, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <Typography variant="h6" component="h2" sx={{ margin: 0 }}>
          Compared Horses ({comparedHorses.length}/2)
        </Typography>
      </div>

      <Table size="small" aria-label="compared horses table" sx={{ minWidth: 650 }}>
        <TableHead>
          <TableRow>
            <TableCell>
              <strong>Name</strong>
            </TableCell>

            <TableCell>
              <strong>Favourite Food</strong>
            </TableCell>

            <TableCell>
              <strong>Height</strong>
            </TableCell>

            <TableCell>
              <strong>Weight</strong>
            </TableCell>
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
  );
}
