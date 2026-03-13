import * as yup from 'yup';

export default yup.object({
  name: yup.string().required('Name is required'),
  favouriteFood: yup.string().required('Favourite food is required'),
  height: yup
    .number()
    .typeError('Height must be a number')
    .positive('Height must be positive')
    .required('Height is required'),
  weight: yup
    .number()
    .typeError('Weight must be a number')
    .positive('Weight must be positive')
    .required('Weight is required'),
});
