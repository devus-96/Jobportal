import { NavLink } from 'react-router'

const itemClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-11 items-center rounded-lg px-3 font-semibold transition-colors duration-150 ${
    isActive ? 'bg-brand-50 text-brand-800' : 'text-stone-600 hover:bg-stone-100'
  }`;

const ProNav = () => (
  <nav aria-label="Mon espace" className="flex gap-1 md:flex-col">
    <NavLink to="/profile" end className={itemClass}>Mes informations</NavLink>
    <NavLink to="/profile/jobApplications" className={itemClass}>Mes candidatures</NavLink>
  </nav>
);

export default ProNav
