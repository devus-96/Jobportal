import { Form, useLoaderData, useSearchParams } from 'react-router';
import type { Job } from '../types/types';
import { Search, MapPin } from 'lucide-react';
import { EmptyState, JobRow, Pagination } from '../components/ui';

const SearchResults = () => {
  const searchJobResponse = useLoaderData() as any;
  const jobs = (searchJobResponse?.data as Job[]) || [];
  const links = searchJobResponse?.meta?.links || [];
  const total: number | undefined = searchJobResponse?.meta?.total;
  const [searchParams] = useSearchParams();

  const title = searchParams.get('title') || '';
  const location = searchParams.get('location') || '';

  const heading = title
    ? `« ${title} »${location ? ` à ${location}` : ''}`
    : location
      ? `Offres à ${location}`
      : 'Toutes les offres';

  const count = total ?? jobs.length;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-5 py-10">
      <div className="space-y-1">
        <h1 className="text-3xl md:text-4xl">{heading}</h1>
        <p className="text-stone-600">
          {count === 0 ? 'Aucune offre trouvée.' : `${count} offre${count > 1 ? 's' : ''} trouvée${count > 1 ? 's' : ''}.`}
        </p>
      </div>

      {/* Affiner la recherche sans revenir à l'accueil */}
      <Form method="get" role="search" className="flex flex-col gap-2 rounded-xl border border-stone-200 bg-white p-2 sm:flex-row">
        <label className="flex min-h-11 flex-1 items-center gap-2 px-3">
          <Search size={18} className="text-stone-400" aria-hidden />
          <span className="sr-only">Poste ou mot-clé</span>
          <input name="title" defaultValue={title} placeholder="Poste ou mot-clé" className="w-full bg-transparent outline-none" />
        </label>
        <label className="flex min-h-11 items-center gap-2 px-3 sm:w-48 sm:border-l sm:border-stone-200">
          <MapPin size={18} className="text-stone-400" aria-hidden />
          <span className="sr-only">Ville</span>
          <input name="location" defaultValue={location} placeholder="Ville" className="w-full bg-transparent outline-none" />
        </label>
        <button type="submit" className="min-h-11 rounded-lg bg-brand-700 px-5 font-semibold text-white hover:bg-brand-800">
          Mettre à jour
        </button>
      </Form>

      {jobs.length > 0 ? (
        <ul className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {jobs.map((j) => (
            <JobRow key={j.id} job={j as any} />
          ))}
        </ul>
      ) : (
        <EmptyState title="Rien ne correspond à cette recherche." action={{ to: '/search-results', label: 'Voir toutes les offres' }}>
          Essayez un mot plus court (« comptable » plutôt que « comptable senior ») ou retirez la ville.
        </EmptyState>
      )}

      <Pagination
        links={links}
        hrefFor={(p) => {
          const qs = new URLSearchParams(searchParams);
          qs.set('page', p);
          return `/search-results?${qs.toString()}`;
        }}
      />
    </div>
  );
};

export default SearchResults;
