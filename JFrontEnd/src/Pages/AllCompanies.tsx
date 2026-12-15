import { useState } from 'react';
import { useLoaderData, NavLink } from 'react-router';
import type { Company } from '../types/types';
import { Search, MapPin } from 'lucide-react';
import { CompanyLogo, EmptyState, PageHeader } from '../components/ui';

const AllCompanies = () => {
  const allCompanies = useLoaderData() as Company[];
  const [searchTerm, setSearchTerm] = useState('');

  const term = searchTerm.toLowerCase();
  const filteredCompanies = allCompanies?.filter(
    (c) => c.name.toLowerCase().includes(term) || c.location?.toLowerCase().includes(term)
  );

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-5 py-10">
      <PageHeader
        title="Les entreprises inscrites"
        intro="Toutes ont été vérifiées par notre équipe avant de pouvoir publier une offre."
      >
        <label className="flex min-h-11 w-full items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 md:w-72">
          <Search size={18} className="text-stone-400" aria-hidden />
          <span className="sr-only">Chercher une entreprise</span>
          <input
            type="text"
            placeholder="Nom ou ville"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent outline-none"
          />
        </label>
      </PageHeader>

      {filteredCompanies && filteredCompanies.length > 0 ? (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCompanies.map((c) => (
            <li key={c.id}>
              <NavLink
                to={`/allcompanies/${c.id}`}
                className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-4 transition-colors duration-150 hover:border-brand-300"
              >
                <CompanyLogo src={c.logo} name={c.name} size={64} />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-stone-900">{c.name}</p>
                  <p className="flex items-center gap-1 truncate text-sm text-stone-500">
                    <MapPin size={14} aria-hidden /> {c.location || 'Ville non précisée'}
                  </p>
                </div>
              </NavLink>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={searchTerm ? `Aucune entreprise ne correspond à « ${searchTerm} ».` : 'Aucune entreprise inscrite pour le moment.'}>
          {searchTerm && 'Vérifiez l’orthographe ou cherchez par ville (Douala, Yaoundé…).'}
        </EmptyState>
      )}
    </div>
  );
};

export default AllCompanies;
