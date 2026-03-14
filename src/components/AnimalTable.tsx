import { useState } from 'react';

import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import type { Horse } from '../types';
import AnimalTableEdit from './AnimalTableEdit';

type TableType = 'horse' | 'pony';

type AnimalTableProps = {
  type: TableType;
  animals: Horse[];
  page: number;
  totalPages: number;
  pageSize: number;
  expandedId: string | null;
  onPrev: () => void;
  onNext: () => void;
  onToggle: (horseId: string) => void;
  onSave?: (horse: Horse) => void;
  onCompare?: (horse: Horse) => void;
  comparedIds?: string[];
};

const headingMap: Record<TableType, string> = {
  horse: 'Horses (400kg or more)',
  pony: 'Ponies (less than 400kg)',
};

export default function AnimalTable({
  type,
  animals,
  page,
  totalPages,
  pageSize,
  expandedId,
  onPrev,
  onNext,
  onToggle,
  onSave,
  onCompare,
  comparedIds = [],
}: AnimalTableProps) {
  const [editingHorse, setEditingHorse] = useState<Horse | null>(null);

  const handleOpenEdit = (horse: Horse) => {
    setEditingHorse(horse);
  };

  const closeEdit = () => setEditingHorse(null);

  return (
    <>
      <TableContainer component={Paper} sx={{ width: '100%', maxWidth: 700 }}>
        <div style={{ margin: 12, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <Typography variant="h6" component="h2" sx={{ margin: 0 }}>
            {headingMap[type]}
          </Typography>

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Button variant="contained" onClick={onPrev} disabled={page === 0}>
              Prev
            </Button>

            <Typography variant="body2" sx={{ alignSelf: 'center' }}>
              Page {page + 1} of {totalPages} ({pageSize} per page)
            </Typography>

            <Button variant="contained" onClick={onNext} disabled={page >= totalPages - 1}>
              Next
            </Button>
          </div>
        </div>

        <Table sx={{ minWidth: 650 }} size="small" aria-label={`${type} table`}>
          <TableBody>
            {animals.length > 0 ? (
              animals.flatMap((horse) => {
                const isExpanded = expandedId === horse.id;

                return [
                  <TableRow key={`${horse.id}-main`}>
                    <TableCell
                      component="th"
                      scope="row"
                      sx={{ cursor: 'pointer', fontWeight: 600 }}
                      onClick={() => onToggle(horse.id)}
                    >
                      {horse.name ?? '-'} {isExpanded ? '▾' : '▸'}
                    </TableCell>

                    <TableCell align="right">
                      <Button variant="outlined" size="small" onClick={() => handleOpenEdit(horse)}>
                        Edit
                      </Button>

                      <Button
                        variant={onCompare && comparedIds?.includes(horse.id) ? 'contained' : 'outlined'}
                        size="small"
                        sx={{ marginLeft: 1 }}
                        onClick={() => onCompare?.(horse)}
                      >
                        Compare
                      </Button>
                    </TableCell>
                  </TableRow>,
                  isExpanded && (
                    <TableRow key={`${horse.id}-detail`}>
                      <TableCell sx={{ paddingY: 0 }} colSpan={3}>
                        <Table size="small" aria-label={`${type} detail table`} sx={{ width: '100%' }}>
                          <TableHead>
                            <TableRow>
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
                  No {type === 'horse' ? 'horses' : 'ponies'} on this page.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <AnimalTableEdit editingHorse={editingHorse} onClose={closeEdit} onSave={onSave} />
    </>
  );
}
