import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Header from './Header';
import BottomNav from './BottomNav';

export default function ProtectedLayout() {
  const { user, loading } = useAuth();

  if (loading) return null; // Or a screen-wide loader

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Header />
      <main className="container">
        <Outlet />
      </main>
      <BottomNav />
    </>
  );
}
