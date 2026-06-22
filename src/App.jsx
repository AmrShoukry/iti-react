import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './pages/Layout';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import NotFound from './pages/NotFound';
import About from './pages/About';
import CoursesLayout from './pages/CoursesLayout';
import NewCourse from './pages/NewCourse';

function App() {
  const routes = createBrowserRouter([
    {
      path: '',
      element: <Layout />,
      children: [
        { index: true, path: '', element: <Home /> },
        {
          path: 'courses',
          element: <CoursesLayout />,
          children: [
            { index: true, path: '', element: <Courses /> },
            { path: ':id', element: <CourseDetails /> },
            { path: 'add', element: <NewCourse /> },
          ],
        },
        { path: 'about', element: <About /> },
        { path: '*', element: <NotFound /> },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={routes} />
    </>
  );
}

export default App;

