import React from 'react';
import CourseCard from './CourseCard';

const CourseSection = () => {
  return (
    <div className="my-5">
      <h2 className="mb-4">Featured Courses</h2>
      <div className="hstack justify-content-between">
        <CourseCard />
        <CourseCard />
        <CourseCard />
      </div>
    </div>
  );
};

export default CourseSection;

