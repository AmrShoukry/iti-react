import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import axios from 'axios';

const NewCourse = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await axios.post(
        'https://jsonplaceholder.typicode.com/posts',
        data,
      );
      reset();
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);

      console.log('Course added successfully:', response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {success && (
        <div className="mt-3 text-success">Course created successfully</div>
      )}

      <h3 className="text-center">Add New Course</h3>

      <Form onSubmit={handleSubmit(onSubmit)}>
        <Form.Group className="mb-3" controlId="title">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            placeholder="Title"
            disabled={isLoading}
            {...register('title', {
              required: {
                value: true,
                message: 'Title is required',
              },
              minLength: {
                value: 3,
                message: 'Title must be at least 3 characters',
              },
            })}
          />
          {errors.title && (
            <small className="text-danger">{errors.title.message}</small>
          )}
        </Form.Group>

        <Form.Group className="mb-3" controlId="duration">
          <Form.Label>Duration</Form.Label>
          <Form.Control
            type="number"
            placeholder="Duration"
            disabled={isLoading}
            {...register('duration', {
              required: {
                value: true,
                message: 'Duration is required',
              },
            })}
          />
          {errors.duration && (
            <small className="text-danger">{errors.duration.message}</small>
          )}
        </Form.Group>

        <Form.Group className="mb-3" controlId="instructor">
          <Form.Label>Instructor</Form.Label>
          <Form.Control
            type="text"
            placeholder="Instructor"
            disabled={isLoading}
            {...register('instructor', {
              required: {
                value: true,
                message: 'Instructor is required',
              },
              minLength: {
                value: 3,
                message: 'Instructor must be at least 3 characters',
              },
            })}
          />
          {errors.instructor && (
            <small className="text-danger">{errors.instructor.message}</small>
          )}
        </Form.Group>

        <Form.Group className="mb-3" controlId="description">
          <Form.Label>Description</Form.Label>
          <Form.Control
            type="text"
            placeholder="Description"
            disabled={isLoading}
            {...register('description', {
              required: {
                value: true,
                message: 'Description is required',
              },
              minLength: {
                value: 10,
                message: 'Description must be at least 10 characters',
              },
            })}
          />
          {errors.description && (
            <small className="text-danger">{errors.description.message}</small>
          )}
        </Form.Group>

        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Adding...' : 'Add Course'}
        </Button>

        {error && <p className="text-danger mt-3">Error: {error}</p>}
      </Form>
    </>
  );
};

export default NewCourse;

