import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { useEffect } from 'react';

const Home = () => {
  useEffect(() => {
    document.title = 'Home';
  }, []);

  return (
    <div>
      <h3 className="text-center">Welcome to My Courses Website</h3>
      <div className="d-flex justify-content-center">
        <Button as={Link} to="/courses" variant="primary">
          View Courses
        </Button>
      </div>
    </div>
  );
};

export default Home;

