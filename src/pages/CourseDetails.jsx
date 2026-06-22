import React, { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const CourseDetails = () => {
  const { id } = useParams();
  const courseId = Number(id);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [course, setCourse] = useState(null);

  async function fetchCourse() {
    try {
      setIsLoading(true);
      const response = await axios.get(
        `https://jsonplaceholder.typicode.com/posts/${courseId}`,
      );
      setCourse(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchCourse();
  }, []);

  useEffect(() => {
    document.title = `Course Details - ${course ? course.title : 'Not Found'}`;
  }, [course]);

  if (isLoading) {
    return <p>Loading course details...</p>;
  }

  if (error) {
    return <p>Error loading course details: {error}</p>;
  }

  return (
    <div>
      <h3 className="text-center">Course Details</h3>
      <div className="hstack justify-content-center align-items-center">
        {course ? <CourseCard course={course} /> : <p>Course not found.</p>}
      </div>
    </div>
  );
};

export default CourseDetails;

