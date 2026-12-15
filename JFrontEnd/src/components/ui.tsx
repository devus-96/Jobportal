import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import { Building2, MapPin, BadgeCheck } from 'lucide-react';
import { formatFCFA, formatDate } from '../utils/format';

/** Logo d'entreprise avec repli sur les initiales (plus humain qu'une icône générique). */
export const CompanyLogo = ({
  src,
  name,
  size = 56,
  className = '',
}: {
  src?: string | null;
  name?: string;
  size?: number;
  className?: string;
}) => {
  const initials = (name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
  return (
    <div
      className={`shrink-0 overflow-hidden rounded-xl border border-stone-200 bg-white flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {src ? (
        <img
          src={src}
          alt={name ? `Logo de ${name}` : 'Logo'}
          width={size}
          height={size}
          loading="lazy"
          className="w-full h-full object-contain p-1"
        />
      ) : initials ? (
        <span className="font-display text-brand-700" style={{ fontSize: size * 0.34 }}>
          {initials}
        </span>
      ) : (
        <Building2 size={size * 0.45} className="text-stone-400" />
      )}
    </div>
  );
};

/** Badge « entreprise vérifiée » explicite, à la place d'une icône décorative. */
export const VerifiedBadge = () => (
  <span
    className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700"
    title="Entreprise vérifiée par l'équipe JobPortal"
  >
    <BadgeCheck size={14} aria-hidden /> Vérifiée
  </span>
);

/** En-tête de page simple : titre, une phrase utile, éventuellement une action à droite. */
export const PageHeader = ({
  title,
  intro,
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) => (
  <header className="flex flex-col gap-5 border-b border-stone-200 pb-6 md:flex-row md:items-end md:justify-between">
    <div className="max-w-2xl space-y-2">
      <h1 className="text-3xl md:text-4xl">{title}</h1>
      {intro && <p className="text-stone-600">{intro}</p>}
    </div>
    {children}
  </header>
);

/** État vide rédigé comme une personne le dirait, avec une action concrète. */
export const EmptyState = ({
  title,
  children,
  action,
}: {
  title: string;
  children?: ReactNode;
  action?: { to: string; label: string };
}) => (
  <div className="rounded-xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
    <p className="font-semibold text-stone-800">{title}</p>
    {children && <p className="mx-auto mt-1 max-w-md text-stone-500">{children}</p>}
    {action && (
      <NavLink
        to={action.to}
        className="mt-4 inline-flex min-h-11 items-center rounded-lg px-4 font-semibold text-brand-700 underline-offset-4 hover:underline"
      >
        {action.label}
      </NavLink>
    )}
  </div>
);

type JobLike = {
  id: string | number;
  title: string;
  location?: string;
  salary?: string | number | null;
  created_at?: string | Date;
  company?: { id?: string | number; name?: string; logo?: string; location?: string } | null;
};

/** Ligne d'offre : lisible sur mobile, infos utiles d'un coup d'œil (lieu, salaire, date). */
export const JobRow = ({ job, showCompany = true }: { job: JobLike; showCompany?: boolean }) => {
  const location = job.location || job.company?.location;
  return (
    <li>
      <NavLink
        to={`/userJobs/${job.id}`}
        className="group flex items-start gap-4 px-4 py-4 transition-colors duration-150 hover:bg-brand-50/60 sm:px-5"
      >
        {showCompany && <CompanyLogo src={job.company?.logo} name={job.company?.name} size={48} />}
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-stone-900 group-hover:text-brand-700">{job.title}</p>
          {showCompany && job.company?.name && (
            <p className="text-sm text-stone-600">{job.company.name}</p>
          )}
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-500">
            {location && (
              <span className="inline-flex items-center gap-1">
                <MapPin size={14} aria-hidden /> {location}
              </span>
            )}
            <span className="font-semibold text-stone-700">{formatFCFA(job.salary, 'Salaire à négocier')}</span>
            {job.created_at && <span>Publiée le {formatDate(job.created_at)}</span>}
          </p>
        </div>
        <span aria-hidden className="mt-1 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand-700">
          →
        </span>
      </NavLink>
    </li>
  );
};

/** Pagination Laravel (meta.links) traduite. */
export const Pagination = ({
  links,
  hrefFor,
}: {
  links: { url: string | null; label: string; active: boolean }[];
  hrefFor: (page: string) => string;
}) => {
  if (!links || links.length <= 3) return null; // une seule page : pas de pagination
  const label = (l: string) =>
    l.includes('Previous') ? '← Précédent' : l.includes('Next') ? 'Suivant →' : l;
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2">
      {links.map((link, i) => {
        const page = link.url ? new URL(link.url).searchParams.get('page') : null;
        const base = 'inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border px-3 text-sm font-semibold';
        if (!page) {
          return (
            <span key={i} className={`${base} border-stone-200 text-stone-300`}>
              {label(link.label)}
            </span>
          );
        }
        return (
          <NavLink
            key={i}
            to={hrefFor(page)}
            aria-current={link.active ? 'page' : undefined}
            className={`${base} ${
              link.active
                ? 'border-brand-700 bg-brand-700 text-white'
                : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
            }`}
          >
            {label(link.label)}
          </NavLink>
        );
      })}
    </nav>
  );
};

/** Style commun des champs de formulaire (≥ 44 px de haut, texte 16 px pour éviter le zoom mobile). */
export const inputClass =
  'block w-full min-h-11 rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-stone-900 placeholder:text-stone-400 outline-none transition-colors duration-150 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20';

/** Message d'erreur annoncé aux lecteurs d'écran. */
export const FormError = ({ children }: { children?: ReactNode }) =>
  children ? (
    <p role="alert" className="rounded-lg border border-terre-100 bg-terre-50 px-4 py-3 text-sm text-terre-700">
      {children}
    </p>
  ) : null;

/** Champ libellé + aide facultative. */
export const Field = ({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) => (
  <label className="block space-y-1.5">
    <span className="text-sm font-semibold text-stone-700">{label}</span>
    {children}
    {hint && <span className="block text-xs text-stone-500">{hint}</span>}
  </label>
);
