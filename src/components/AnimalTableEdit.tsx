import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import { Formik, Form } from 'formik';

import type { Horse } from '../types';
import animalSchema from '../util/validaton/animalSchema';

type AnimalTableEditProps = {
  editingHorse: Horse | null;
  onClose: () => void;
  onSave?: (horse: Horse) => void;
};

export default function AnimalTableEdit({ editingHorse, onClose, onSave }: AnimalTableEditProps) {
  if (!editingHorse) {
    return null;
  }

  return (
    <Dialog open={Boolean(editingHorse)} onClose={onClose} fullWidth>
      <DialogTitle>Edit {editingHorse?.name ?? ' Animal'}</DialogTitle>

      <DialogContent>
        <Formik
          initialValues={{
            name: editingHorse.name ?? '',
            favouriteFood: editingHorse.profile?.favouriteFood ?? '',
            height: String(editingHorse.profile?.physical?.height ?? ''),
            weight: String(editingHorse.profile?.physical?.weight ?? ''),
          }}
          validationSchema={animalSchema}
          onSubmit={(values) => {
            const updated: Horse = {
              ...editingHorse,
              name: values.name,
              profile: {
                ...editingHorse.profile,
                favouriteFood: values.favouriteFood,
                physical: {
                  ...editingHorse.profile?.physical,
                  height: Number(values.height),
                  weight: Number(values.weight),
                },
              },
            };

            onSave?.(updated);
            onClose();
          }}
        >
          {({ handleChange, values, errors, touched }) => (
            <Form>
              <TextField
                fullWidth
                margin="dense"
                label="Name"
                name="name"
                value={values.name}
                onChange={handleChange}
                error={Boolean(touched.name && errors.name)}
                helperText={touched.name && errors.name}
              />

              <TextField
                fullWidth
                margin="dense"
                label="Favourite Food"
                name="favouriteFood"
                value={values.favouriteFood}
                onChange={handleChange}
                error={Boolean(touched.favouriteFood && errors.favouriteFood)}
                helperText={touched.favouriteFood && errors.favouriteFood}
              />

              <TextField
                fullWidth
                margin="dense"
                label="Height"
                name="height"
                value={values.height}
                onChange={handleChange}
                error={Boolean(touched.height && errors.height)}
                helperText={touched.height && errors.height}
              />

              <TextField
                fullWidth
                margin="dense"
                label="Weight"
                name="weight"
                value={values.weight}
                onChange={handleChange}
                error={Boolean(touched.weight && errors.weight)}
                helperText={touched.weight && errors.weight}
              />

              <DialogActions>
                <Button onClick={onClose}>Cancel</Button>

                <Button type="submit" variant="contained">
                  Save
                </Button>
              </DialogActions>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
}
