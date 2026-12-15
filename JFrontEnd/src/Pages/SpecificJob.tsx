import { useEffect, useState } from 'react';
import { NavLink, useLoaderData, Form, useNavigation } from 'react-router';
import { useContextHook } from '../Context/context';
import { axiosClient } from '../axios/axiosutils';
import { MapPin, Wallet, CalendarDays, CheckCircle2, Globe } from 'lucide-react';
import { CompanyLogo, VerifiedBadge } from '../components/ui';
import { formatDate, formatFCFA } from '../utils/format';

const DEFAULT_COVER = '/images/placeholders/cover.svg';

const SpecificJob = () => {
  const specificJob = useLoaderData() as any;
  const company = specificJob.company || {};
  const navigation = useNavigation();
  const submitting = navigation.state === 'submitting';

  const { token } = useContextHook();
  const [hasApplied, setHasApplied] = useState(false);
  // Pas de vérification à faire si l'utilisateur n'est pas connecté
  const [loading, setLoading] = useState(Boolean(token));

  const requirementsList: string[] =
    specificJob.requirements?.split('\n').filter((item: string) => item.trim() !== '') || [];

  useEffect(() => {
    if (token) {
      axiosClient
        .get(`/existingJobApplication/${specificJob.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => setHasApplied(res.data.hasApplied))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [token, specificJob.id]);

  const facts = [
    { icon: MapPin, label: 'Lieu', value: specificJob.location || company.location || 'Non précisé' },
    { icon: Wallet, label: 'Salaire mensuel', value: formatFCFA(specificJob.salary) },
    {
      icon: CalendarDays,
      label: 'Date limite',
      value: specificJob.deadline ? formatDate(specificJob.deadline) : 'Pas de date limite',
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <NavLink to="/search-results" className="text-sm font-semibold text-brand-700 hover:underline">
        ← Retour aux offres
      </NavLink>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_320px]">
        {/* Colonne principale : l'offre */}
        <article className="space-y-8">
          <header className="space-y-3">
            <h1 className="text-3xl md:text-4xl">{specificJob.title}</h1>
            <p className="text-stone-600">
              Chez{' '}
              <NavLink to={`/allcompanies/${company.id}`} className="font-semibold text-brand-700 hover:underline">
                {company.name}
              </NavLink>
              {specificJob.created_at && <> · publiée le {formatDate(specificJob.created_at)}</>}
            </p>
            <dl className="grid grid-cols-1 gap-3 rounded-xl border border-stone-200 bg-white p-4 sm:grid-cols-3">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon size={20} className="mt-0.5 shrink-0 text-ocre-600" aria-hidden />
                  <div>
                    <dt className="text-sm text-stone-500">{label}</dt>
                    <dd className="font-semibold text-stone-900">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </header>

          <section className="space-y-2">
            <h2 className="text-xl">Le poste</h2>
            <p className="whitespace-pre-line text-stone-700">{specificJob.description}</p>
          </section>

          {requirementsList.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-xl">Ce que l'entreprise attend</h2>
              <ul className="list-disc space-y-1.5 pl-5 text-stone-700 marker:text-brand-600">
                {requirementsList.map((req, index) => (
                  <li key={index}>{req.replace(/^[•\-*]\s*/, '')}</li>
                ))}
              </ul>
            </section>
          )}

          {company.description && (
            <section className="space-y-2 border-t border-stone-200 pt-6">
              <h2 className="text-xl">À propos de {company.name}</h2>
              <p className="text-stone-700">{company.description}</p>
            </section>
          )}
        </article>

        {/* Colonne latérale : entreprise + candidature (reste visible sur grand écran) */}
        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
            <img
              src={company.background_photo || DEFAULT_COVER}
              alt=""
              width={640}
              height={160}
              loading="lazy"
              className="h-24 w-full object-cover"
            />
            <div className="-mt-8 space-y-2 px-4 pb-4">
              <CompanyLogo src={company.logo} name={company.name} size={64} className="shadow-sm" />
              <p className="font-semibold text-stone-900">{company.name}</p>
              <VerifiedBadge />
              {company.website && (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-700 hover:underline"
                >
                  <Globe size={16} aria-hidden /> Site de l'entreprise
                </a>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-4">
            {loading ? (
              <div className="space-y-3" aria-busy="true" aria-label="Chargement">
                <div className="h-5 w-2/3 animate-pulse rounded bg-stone-200" />
                <div className="h-11 animate-pulse rounded bg-stone-100" />
              </div>
            ) : !token ? (
              <div className="space-y-3">
                <h2 className="text-lg">Ce poste vous intéresse ?</h2>
                <p className="text-sm text-stone-600">Connectez-vous pour envoyer votre CV en quelques clics.</p>
                <NavLink
                  to="/login"
                  className="flex min-h-12 items-center justify-center rounded-lg bg-brand-700 font-semibold text-white hover:bg-brand-800"
                >
                  Se connecter
                </NavLink>
                <p className="text-center text-sm text-stone-500">
                  Pas encore de compte ?{' '}
                  <NavLink to="/register" className="font-semibold text-brand-700 hover:underline">
                    Inscrivez-vous
                  </NavLink>
                </p>
              </div>
            ) : hasApplied ? (
              <p className="flex items-start gap-2 text-brand-800">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" aria-hidden />
                <span>
                  Votre candidature a bien été envoyée. Suivez son état dans{' '}
                  <NavLink to="/profile/jobApplications" className="font-semibold underline">
                    vos candidatures
                  </NavLink>
                  .
                </span>
              </p>
            ) : (
              <Form method="post" encType="multipart/form-data" className="space-y-3">
                <h2 className="text-lg">Postuler</h2>
                <input type="hidden" name="job_id" value={specificJob.id} />
                <label className="block space-y-1">
                  <span className="text-sm font-semibold text-stone-700">Votre CV (PDF ou photo)</span>
                  <input
                    type="file"
                    name="cv_path"
                    required
                    accept=".pdf,image/*"
                    className="block w-full text-sm text-stone-600 file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:font-semibold file:text-brand-800"
                  />
                </label>
                <p className="text-xs text-stone-500">Un fichier léger s'envoie plus vite si votre connexion est faible.</p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-12 w-full rounded-lg bg-brand-700 font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
                >
                  {submitting ? 'Envoi en cours…' : 'Envoyer ma candidature'}
                </button>
              </Form>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default SpecificJob;
