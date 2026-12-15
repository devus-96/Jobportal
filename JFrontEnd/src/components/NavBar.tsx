import { NavLink, useLocation } from "react-router";
import { logout } from "../utils/auth";
import { useState } from "react";
import { useContextHook } from "../Context/context";
import { Menu, X, UserRound } from "lucide-react";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center px-1 font-semibold transition-colors duration-150 ${
    isActive ? "text-brand-700" : "text-stone-600 hover:text-brand-700"
  }`;

const NavBar = () => {
  const { token, setToken } = useContextHook();
  const [error, setError] = useState("");
  const location = useLocation();
  // Le menu mobile est lié à la page où il a été ouvert : il se referme tout seul en changeant de page
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === location.pathname;

  const handleLogout = async () => {
    const success = await logout(token);
    if (success) {
      localStorage.clear();
      setToken("");
      setError("");
    } else {
      setError("La déconnexion n'a pas abouti. Vérifiez votre connexion et réessayez.");
    }
  };

  const links = (
    <>
      <NavLink to="/search-results" className={linkClass}>Offres</NavLink>
      <NavLink to="/jobbycategory" className={linkClass}>Secteurs</NavLink>
      <NavLink to="/allcompanies" className={linkClass}>Entreprises</NavLink>
    </>
  );

  const account = token ? (
    <>
      <NavLink to="/profile" className={linkClass}>
        <UserRound size={18} className="mr-1.5" aria-hidden /> Mon espace
      </NavLink>
      <button
        type="button"
        onClick={handleLogout}
        className="inline-flex min-h-11 items-center px-1 font-semibold text-stone-500 hover:text-terre-600"
      >
        Se déconnecter
      </button>
    </>
  ) : (
    <>
      <NavLink to="/companies" className={linkClass}>Recruteurs</NavLink>
      <NavLink to="/login" className={linkClass}>Se connecter</NavLink>
      <NavLink
        to="/register"
        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-700 px-4 font-semibold text-white transition-colors duration-150 hover:bg-brand-800"
      >
        Créer un compte
      </NavLink>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2" aria-label="Navigation principale">
        <NavLink to="/" className="font-display text-2xl text-brand-800">
          Job<span className="text-ocre-600">Portal</span>
        </NavLink>

        <div className="hidden items-center gap-6 md:flex">
          {links}
          <span aria-hidden className="h-6 w-px bg-stone-200" />
          {account}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-stone-700 md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpenOn(open ? null : location.pathname)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div id="menu-mobile" className="flex flex-col gap-1 border-t border-stone-200 px-5 py-3 md:hidden">
          {links}
          <hr className="my-2 border-stone-200" />
          {account}
        </div>
      )}

      {error && (
        <p role="alert" className="bg-terre-50 px-5 py-2 text-center text-sm text-terre-700">
          {error}
        </p>
      )}
    </header>
  );
};

export default NavBar;
