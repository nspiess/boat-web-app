import { Boat } from '../../services/boat.service';
import './boat.detail.css';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { useState } from 'react';

export type BoatFormProps = {
  boat?: Boat;
  onSubmit?: (boat: Partial<Boat>) => Promise<void>;
  _message?: string;
  resetAfterSubmit?: boolean;
  onSubmitLabel?: string;
};

const BoatForm = ({
  boat,
  onSubmit,
  _message,
  resetAfterSubmit = true,
  onSubmitLabel,
}: BoatFormProps) => {
  console.log('boat form');
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>(_message || '');

  const validationSchema = () => {
    return Yup.object().shape({
      name: Yup.string().required('Name is required'),
      description: Yup.string().required('Description is required'),
    });
  };

  const onButtonClick = (formValue: Omit<Boat, 'id'>) => {
    const { name, description } = formValue;
    setLoading(true);
    setMessage('');

    onSubmit &&
      onSubmit({ name, description, id: boat?.id }).then(() => {
        setLoading(false);
      });

    if (resetAfterSubmit) {
      formValue.name = '';
      formValue.description = '';
    }
  };

  const initialValues: Omit<Boat, 'id'> = {
    name: boat?.name || '',
    description: boat?.description || '',
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onButtonClick}
      enableReinitialize={true}
    >
      <Form>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <Field
            name="name"
            type="text"
            className="form-control"
            autoComplete="off"
          />
          <ErrorMessage
            name="name"
            component="div"
            className="alert alert-danger"
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <Field
            name="description"
            type="text"
            className="form-control"
            autoComplete="off"
          />
          <ErrorMessage
            name="description"
            component="div"
            className="alert alert-danger"
          />
        </div>
        <div className="form-group">
          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={loading}
          >
            {loading && (
              <span className="spinner-border spinner-border-sm"></span>
            )}
            <span>{onSubmitLabel}</span>
          </button>
        </div>
        {message && (
          <div className="form-group">
            <div className="alert alert-danger" role="alert">
              {message}
            </div>
          </div>
        )}
      </Form>
    </Formik>
  );
};

export default BoatForm;
