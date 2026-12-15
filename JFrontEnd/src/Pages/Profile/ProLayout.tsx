import { Outlet } from 'react-router'
import NavBar from '../../components/NavBar'
import ProNav from './ProNav'

const ProLayout = () => {
  return (
    <div className="min-h-screen">
      <NavBar />
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-8 md:flex-row">
        <aside className="md:w-56 md:shrink-0">
          <ProNav />
        </aside>
        <main className="min-w-0 flex-1 rounded-xl border border-stone-200 bg-white p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default ProLayout
