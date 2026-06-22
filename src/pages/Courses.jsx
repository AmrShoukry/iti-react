import { useEffect, useState } from 'react';
import CourseCard from '../components/CourseCard';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Courses = () => {
  useEffect(() => {
    console.log('Courses page mounted');
    document.title = 'Courses';

    return () => {
      console.log('Courses page unmounted');
    };
  }, []);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);

  async function fetchCourses() {
    try {
      setIsLoading(true);
      const response = await axios.get(
        'https://jsonplaceholder.typicode.com/posts',
      );
      const coursesData = response.data.slice(0, 10);
      setCourses(coursesData);
      setFilteredCourses(coursesData);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchCourses();
  }, []);

  const [search, setSearch] = useState('');

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    const filteredCourses = courses.filter(
      (course) =>
        course.title.toLowerCase().includes(e.target.value.toLowerCase()) ||
        course.body.toLowerCase().includes(e.target.value.toLowerCase()),
    );
    setFilteredCourses(filteredCourses);
  };

  useEffect(() => {
    console.log('Search value changed:', search);
  }, [search]);

  if (isLoading) {
    return <p>Loading courses...</p>;
  }

  if (error) {
    return <p>Error loading courses: {error}</p>;
  }

  return (
    <div>
      <div className="hstack gap-4 align-items-center justify-content-center mb-4">
        <h2 className="">Featured Courses</h2>
        <Button as={Link} variant="primary" to="/courses/add" className="">
          Add Course
        </Button>
      </div>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => handleSearchChange(e)}
      />

      <div
        className="d-grid"
        style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default Courses;

