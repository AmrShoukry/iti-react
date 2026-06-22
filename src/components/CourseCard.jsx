import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function CourseCard({ course }) {
  const { title, body } = course;

  // const [isFavorite, setIsFavorite] = React.useState(false);
  return (
    <Card style={{ width: '18rem' }}>
      {/* <Card.Img variant="top" src={image} /> */}
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{body}</Card.Text>
        {/* <Card.Text>{`Duration: ${duration} hours`}</Card.Text>
        <Card.Text>
          Status: {isAvailable ? 'Available' : 'Comming Soon'}
        </Card.Text> */}
        <div className="vstack gap-3">
          {/* <Button
            variant="outline-primary"
            onClick={() => setIsFavorite((prev) => !prev)}>
            {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </Button> */}

          <Button variant="primary" as={Link} to={`/courses/${course.id}`}>
            View Details
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default CourseCard;

