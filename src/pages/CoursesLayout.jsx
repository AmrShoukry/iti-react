import { Outlet } from 'react-router-dom';

const CoursesLayout = () => {
  return (
    <>
      <h6 className="text-center">Courses</h6>
      <Outlet />
    </>
  );
};

export default CoursesLayout;

