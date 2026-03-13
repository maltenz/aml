import { useState } from 'react';

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';

import type { Horse } from '../types';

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
}: AnimalTableProps) {
  const [editingHorse, setEditingHorse] = useState<Horse | null>(null);
  const [draft, setDraft] = useState({ name: '', favouriteFood: '', height: '', weight: '' });

  const handleOpenEdit = (horse: Horse) => {
    setEditingHorse(horse);
    setDraft({
      name: horse.name ?? '',
      favouriteFood: horse.profile?.favouriteFood ?? '',
      height: String(horse.profile?.physical?.height ?? ''),
      weight: String(horse.profile?.physical?.weight ?? ''),
    });
  };

  const closeEdit = () => setEditingHorse(null);

  const handleSave = () => {
    if (!editingHorse) return;
    const updated: Horse = {
      ...editingHorse,
      name: draft.name,
      profile: {
        ...editingHorse.profile,
        favouriteFood: draft.favouriteFood,
        physical: {
          ...editingHorse.profile?.physical,
          height: Number(draft.height) || undefined,
          weight: Number(draft.weight) || undefined,
        },
      },
    };
    onSave?.(updated);
    closeEdit();
  };

  return (
    <>
      <TableContainer component={Paper} sx={{ width: '100%', maxWidth: 700 }}>
        <div style={{ margin: 12, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <h2 style={{ margin: 0 }}>{headingMap[type]}</h2>

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Button variant="contained" onClick={onPrev} disabled={page === 0}>
              Prev
            </Button>

            <span>
              Page {page + 1} of {totalPages} ({pageSize} per page)
            </span>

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
                    </TableCell>
                  </TableRow>,
                  isExpanded && (
                    <TableRow key={`${horse.id}-detail`}>
                      <TableCell sx={{ paddingY: 0 }} colSpan={2}>
                        <Table size="small" aria-label={`${type} detail table`} sx={{ width: '100%' }}>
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
                  No {type === 'horse' ? 'horses' : 'ponies'} on this page.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={Boolean(editingHorse)} onClose={closeEdit} fullWidth>
        <DialogTitle>Edit {editingHorse?.name ?? ' Animal'}</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            margin="dense"
            label="Name"
            value={draft.name}
            onChange={(event) => setDraft((prev) => ({ ...prev, name: event.target.value }))}
          />

          <TextField
            fullWidth
            margin="dense"
            label="Favourite Food"
            value={draft.favouriteFood}
            onChange={(event) => setDraft((prev) => ({ ...prev, favouriteFood: event.target.value }))}
          />

          <TextField
            fullWidth
            margin="dense"
            label="Height"
            value={draft.height}
            onChange={(event) => setDraft((prev) => ({ ...prev, height: event.target.value }))}
          />

          <TextField
            fullWidth
            margin="dense"
            label="Weight"
            value={draft.weight}
            onChange={(event) => setDraft((prev) => ({ ...prev, weight: event.target.value }))}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={closeEdit}>Cancel</Button>

          <Button onClick={handleSave} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
