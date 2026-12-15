import { Outlet } from 'react-router';
import AdminNav from './AdminNav';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen md:flex">
      <AdminNav />
      <main className="min-w-0 flex-1 pb-16">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminDashboard;
