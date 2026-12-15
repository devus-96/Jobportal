import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { useContextHook } from '../../../Context/context';
import { logout } from '../../../utils/auth';

const itemClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center rounded-lg px-3 font-semibold transition-colors duration-150 ${
    isActive ? 'bg-brand-50 text-brand-800' : 'text-stone-600 hover:text-brand-700'
  }`;

const ComNav = () => {
  const { token, setToken, setCompanyId } = useContextHook();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogout = async () => {
    const success = await logout(token);
    if (success) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      localStorage.removeItem('company_id');
      localStorage.removeItem('user_id');
      setToken("");
      setCompanyId("");
      navigate("/");
    } else {
      setError("La déconnexion n'a pas abouti. Vérifiez votre connexion et réessayez.");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-2">
        <NavLink to={token ? "/companies/dashboard" : "/companies"} className="flex items-baseline gap-2">
          <span className="font-display text-2xl text-brand-800">Job<span className="text-ocre-600">Portal</span></span>
          <span className="text-sm font-semibold text-stone-500">Recruteurs</span>
        </NavLink>

        <nav aria-label="Espace recruteur" className="flex flex-wrap items-center gap-1">
          {token ? (
            <>
              <NavLink to="/companies/dashboard" className={itemClass}>Tableau de bord</NavLink>
              <NavLink to="/companies/uploadJob" className={itemClass}>Publier une offre</NavLink>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-11 items-center px-3 font-semibold text-stone-500 hover:text-terre-600"
              >
                Se déconnecter
              </button>
            </>
          ) : (
            <>
              <NavLink to="/" end className={(s) => `${itemClass(s)} max-sm:hidden`}>Site candidats</NavLink>
              <NavLink to="/companies/companylogin" className={itemClass}>Se connecter</NavLink>
              <NavLink
                to="/companies/companyregister"
                className="inline-flex min-h-11 items-center rounded-lg bg-brand-700 px-4 font-semibold text-white hover:bg-brand-800"
              >
                Inscrire mon entreprise
              </NavLink>
            </>
          )}
        </nav>
      </div>
      {error && (
        <p role="alert" className="bg-terre-50 px-5 py-2 text-center text-sm text-terre-700">{error}</p>
      )}
    </header>
  );
};

export default ComNav;
