import { NavLink, Outlet } from 'react-router'
import NavBar from '../components/NavBar'

const Layout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="mt-16 bg-brand-950 text-brand-100">
        <div className="liseret" aria-hidden />
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 text-sm sm:grid-cols-3">
          <div>
            <p className="font-display text-xl text-white">JobPortal</p>
            <p className="mt-2 max-w-xs">
              Le lien direct entre les entreprises qui recrutent au Cameroun et les personnes qui cherchent un emploi.
            </p>
          </div>
          <div>
            <p className="font-semibold text-white">Candidats</p>
            <ul className="mt-2 space-y-1">
              <li><NavLink to="/search-results" className="hover:text-white">Toutes les offres</NavLink></li>
              <li><NavLink to="/jobbycategory" className="hover:text-white">Offres par secteur</NavLink></li>
              <li><NavLink to="/register" className="hover:text-white">Créer un compte</NavLink></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">Recruteurs</p>
            <ul className="mt-2 space-y-1">
              <li><NavLink to="/companies" className="hover:text-white">Publier une offre</NavLink></li>
              <li><NavLink to="/allcompanies" className="hover:text-white">Entreprises inscrites</NavLink></li>
            </ul>
          </div>
        </div>
        <p className="border-t border-white/10 px-5 py-4 text-center text-xs text-brand-300">
          © {new Date().getFullYear()} JobPortal
        </p>
      </footer>
    </div>
  )
}

export default Layout
