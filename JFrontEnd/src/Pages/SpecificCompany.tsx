import { useState } from 'react';
import { useLoaderData } from 'react-router';
import type { Company } from '../types/types';
import { MapPin, Globe } from 'lucide-react';
import { CompanyLogo, EmptyState, JobRow, VerifiedBadge } from '../components/ui';

const DEFAULT_COVER = '/images/placeholders/cover.svg';

const SpecificCompany = () => {
  const companyWithJob = useLoaderData() as Company;
  const jobs = companyWithJob.uploaded_jobs || [];

  const [isExpanded, setIsExpanded] = useState(false);
  const descriptionText = companyWithJob.description || "Cette entreprise n'a pas encore rédigé sa présentation.";
  const isLongText = descriptionText.length > 280;

  return (
    <div className="pb-16">
      <div className="mx-auto max-w-5xl px-5 pt-6">
        <img
          src={companyWithJob.background_photo || DEFAULT_COVER}
          alt=""
          width={1200}
          height={320}
          className="h-40 w-full rounded-xl object-cover md:h-56"
        />
        <div className="-mt-10 flex flex-col gap-4 px-2 sm:flex-row sm:items-end">
          <CompanyLogo src={companyWithJob.logo} name={companyWithJob.name} size={96} className="border-4 border-white shadow-sm" />
          <div className="space-y-1 pb-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl md:text-3xl">{companyWithJob.name}</h1>
              <VerifiedBadge />
            </div>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-stone-600">
              <span className="inline-flex items-center gap-1">
                <MapPin size={16} aria-hidden /> {companyWithJob.location || 'Ville non précisée'}
              </span>
              {companyWithJob.website && (
                <a
                  href={companyWithJob.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 font-semibold text-brand-700 hover:underline"
                >
                  <Globe size={16} aria-hidden /> Site web
                </a>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-10 px-5 md:grid-cols-[2fr_1fr]">
        <section aria-labelledby="postes" className="space-y-4 md:order-1">
          <h2 id="postes" className="text-2xl">
            {jobs.length > 0
              ? `${jobs.length} poste${jobs.length > 1 ? 's' : ''} ouvert${jobs.length > 1 ? 's' : ''}`
              : 'Postes ouverts'}
          </h2>
          {jobs.length > 0 ? (
            <ul className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
              {jobs.map((j) => (
                <JobRow key={j.id} job={{ ...(j as any), company: { location: companyWithJob.location } }} showCompany={false} />
              ))}
            </ul>
          ) : (
            <EmptyState title="Aucun poste ouvert en ce moment." action={{ to: '/search-results', label: 'Voir les autres offres' }}>
              {companyWithJob.name} n'a pas d'offre active. Revenez plus tard.
            </EmptyState>
          )}
        </section>

        <section aria-labelledby="apropos" className="space-y-2 md:order-2">
          <h2 id="apropos" className="text-xl">Qui sont-ils ?</h2>
          <p className={`text-stone-700 ${!isExpanded && isLongText ? 'line-clamp-6' : ''}`}>{descriptionText}</p>
          {isLongText && (
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="min-h-11 text-sm font-semibold text-brand-700 hover:underline"
            >
              {isExpanded ? 'Réduire' : 'Lire la suite'}
            </button>
          )}
        </section>
      </div>
    </div>
  );
};

export default SpecificCompany;
