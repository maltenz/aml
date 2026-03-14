import { Box } from '@mui/material';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { Formik, Form } from 'formik';

import type { Horse } from '../types';
import animalSchema from '../util/validaton/animalSchema';

type AnimalAddProps = {
  onCreate: (horse: Horse) => Promise<void>;
};

export default function AnimalAdd({ onCreate }: AnimalAddProps) {
  return (
    <Paper style={{ width: '100%', maxWidth: 700, marginBottom: 16 }}>
      <Box p={2}>
        <Typography variant="h6" component="h2" sx={{ marginTop: 0 }}>
          Add a Horse
        </Typography>

        <Formik
          initialValues={{ name: '', favouriteFood: '', height: '', weight: '' }}
          validationSchema={animalSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              await onCreate({
                id:
                  typeof crypto !== 'undefined' && 'randomUUID' in crypto
                    ? crypto.randomUUID()
                    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                name: values.name,
                profile: {
                  favouriteFood: values.favouriteFood,
                  physical: {
                    height: Number(values.height),
                    weight: Number(values.weight),
                  },
                },
              });
              resetForm();
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ handleChange, values, errors, touched, isSubmitting }) => (
            <Form style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
              <TextField
                fullWidth
                variant="standard"
                label="Name"
                name="name"
                value={values.name}
                onChange={handleChange}
                error={Boolean(touched.name && errors.name)}
                helperText={touched.name && errors.name}
              />

              <TextField
                fullWidth
                variant="standard"
                label="Favourite Food"
                name="favouriteFood"
                value={values.favouriteFood}
                onChange={handleChange}
                error={Boolean(touched.favouriteFood && errors.favouriteFood)}
                helperText={touched.favouriteFood && errors.favouriteFood}
              />

              <TextField
                fullWidth
                variant="standard"
                label="Height"
                name="height"
                value={values.height}
                onChange={handleChange}
                error={Boolean(touched.height && errors.height)}
                helperText={touched.height && errors.height}
              />

              <TextField
                fullWidth
                variant="standard"
                label="Weight"
                name="weight"
                value={values.weight}
                onChange={handleChange}
                error={Boolean(touched.weight && errors.weight)}
                helperText={touched.weight && errors.weight}
              />

              <div style={{ textAlign: 'right' }}>
                <Button type="submit" variant="contained" disabled={isSubmitting}>
                  Create Horse
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Box>
    </Paper>
  );
}
