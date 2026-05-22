import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import Home from './pages/Home/Home';
import AllAppointments from './pages/AllAppointments';
import DoctorDetails from './pages/DoctorDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './pages/Dashboard/DashboardLayout';
import MyBookings from './pages/Dashboard/MyBookings';
import MyProfile from './pages/Dashboard/MyProfile';
import NotFound from './pages/NotFound';
import PrivateRoute from './routes/PrivateRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'appointments', element: <AllAppointments /> },
      { path: 'doctor/:id',   element: <PrivateRoute><DoctorDetails /></PrivateRoute> },
      { path: 'login',        element: <Login /> },
      { path: 'register',     element: <Register /> },
      {
        path: 'dashboard',
        element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
        children: [
          { index: true, element: <Navigate to="my-bookings" replace /> },
          { path: 'my-bookings', element: <MyBookings /> },
          { path: 'my-profile',  element: <MyProfile /> },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
