import { useState } from 'react';
import { useLoaderData, NavLink } from 'react-router';
import type { Category } from '../types/types';
import { Search } from 'lucide-react';
import { EmptyState, PageHeader } from '../components/ui';

const JobByCategory = () => {
  const allCategories = useLoaderData() as Category[];
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = allCategories?.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-5 py-10">
      <PageHeader title="Les offres par secteur" intro="Choisissez votre domaine pour ne voir que les offres qui vous concernent.">
        <label className="flex min-h-11 w-full items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 md:w-72">
          <Search size={18} className="text-stone-400" aria-hidden />
          <span className="sr-only">Filtrer les secteurs</span>
          <input
            type="text"
            placeholder="Filtrer : santé, BTP…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent outline-none"
          />
        </label>
      </PageHeader>

      {filteredCategories && filteredCategories.length > 0 ? (
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((c) => (
            <li key={c.id}>
              <NavLink
                to={`/category/${c.id}`}
                className="flex min-h-16 items-center gap-3 rounded-lg border border-stone-200 bg-white px-4 py-3 transition-colors duration-150 hover:border-brand-300 hover:bg-brand-50/60"
              >
                {c.icon ? (
                  <img src={c.icon} alt="" width={36} height={36} loading="lazy" className="h-9 w-9 object-contain" />
                ) : (
                  <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-md bg-ocre-100 font-display text-ocre-700">
                    {c.name.charAt(0)}
                  </span>
                )}
                <span className="font-semibold text-stone-800">{c.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={searchTerm ? `Aucun secteur ne correspond à « ${searchTerm} ».` : 'Aucun secteur pour le moment.'}>
          {searchTerm && 'Essayez un autre mot, par exemple « finance » ou « santé ».'}
        </EmptyState>
      )}
    </div>
  );
};

export default JobByCategory;
