import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { useContextHook } from '../../Context/context';
import { logout } from '../../utils/auth';

const LINKS = [
  { to: '/admin', label: "Vue d'ensemble", end: true },
  { to: '/admin/pendingcompanies', label: 'Entreprises à valider' },
  { to: '/admin/pendingjobs', label: 'Offres à valider' },
  { to: '/admin/job-applications', label: 'Candidatures' },
  { to: '/admin/manage', label: 'Secteurs et contenus' },
];

const itemClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-11 shrink-0 items-center rounded-lg px-3 font-semibold transition-colors duration-150 ${
    isActive ? 'bg-brand-50 text-brand-800' : 'text-stone-600 hover:bg-stone-100'
  }`;

const AdminNav = () => {
  const { token, setToken } = useContextHook();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogout = async () => {
    const success = await logout(token);
    if (success) {
      localStorage.clear();
      setToken("");
      navigate("/");
    } else {
      setError("La déconnexion n'a pas abouti. Réessayez.");
    }
  };

  return (
    <aside className="border-b border-stone-200 bg-white md:sticky md:top-0 md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:justify-between md:border-b-0 md:border-r">
      <div className="px-4 pt-4 md:space-y-6">
        <p className="font-display text-xl text-brand-800">
          Job<span className="text-ocre-600">Portal</span> <span className="font-sans text-sm text-stone-500">Admin</span>
        </p>
        <nav aria-label="Administration" className="-mx-1 mt-3 flex gap-1 overflow-x-auto pb-3 md:mt-0 md:flex-col md:overflow-visible">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={itemClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="hidden border-t border-stone-200 p-4 md:block">
        {error && <p role="alert" className="mb-2 text-sm text-terre-700">{error}</p>}
        <button onClick={handleLogout} className="min-h-11 font-semibold text-stone-500 hover:text-terre-600">
          Se déconnecter
        </button>
      </div>
    </aside>
  );
};

export default AdminNav;
