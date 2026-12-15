import { Form, useLoaderData, NavLink } from 'react-router';
import type { Category } from '../types/types';
import { Search, MapPin } from 'lucide-react';
import { CompanyLogo, EmptyState, JobRow, Pagination } from '../components/ui';

// Photo du hero : recadrée et compressée depuis src/assets/image3.jpg (WebP 960×720, ~39 Ko).
// Avant mise en ligne : confirmer la source, la licence et le lieu de la photo.
const HERO_IMAGE = '/images/hero.webp';

const CITIES = ['Douala', 'Yaoundé', 'Bafoussam', 'Bamenda', 'Garoua', 'Kribi'];

const Home = () => {
  const { allCategories, jobsResponse, topCompanies } = useLoaderData() as any;
  const latestJobs = jobsResponse?.data || [];
  const links = jobsResponse?.meta?.links || [];

  return (
    <div className="pb-20">
      {/* Accroche + recherche : un seul message, une seule action principale */}
      <section className="relative overflow-hidden bg-brand-800 text-white">
        <div aria-hidden className="motif-ndop absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-12 md:py-16 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div className="space-y-6">
            <h1 className="max-w-xl text-4xl text-white md:text-5xl">
              Trouvez du travail au Cameroun, sans perdre de temps.
            </h1>
            <p className="max-w-lg text-lg text-brand-100">
              Des offres publiées par des entreprises que nous vérifions une à une. Créez votre compte,
              envoyez votre CV et suivez vos candidatures depuis votre téléphone.
            </p>

            <Form
              action="/search-results"
              method="get"
              role="search"
              className="flex max-w-xl flex-col gap-2 rounded-xl bg-white p-2 sm:flex-row"
            >
              <label className="flex min-h-12 flex-1 items-center gap-2 rounded-lg px-3 text-stone-900">
                <Search size={18} className="shrink-0 text-stone-400" aria-hidden />
                <span className="sr-only">Poste ou mot-clé</span>
                <input
                  className="w-full bg-transparent outline-none placeholder:text-stone-400"
                  type="text"
                  name="title"
                  placeholder="Comptable, chauffeur, développeur…"
                />
              </label>
              <label className="flex min-h-12 items-center gap-2 rounded-lg px-3 text-stone-900 sm:w-44 sm:border-l sm:border-stone-200">
                <MapPin size={18} className="shrink-0 text-stone-400" aria-hidden />
                <span className="sr-only">Ville</span>
                <input
                  className="w-full bg-transparent outline-none placeholder:text-stone-400"
                  type="text"
                  name="location"
                  placeholder="Ville"
                  list="villes"
                />
                <datalist id="villes">
                  {CITIES.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </label>
              <button
                className="min-h-12 rounded-lg bg-ocre-400 px-6 font-semibold text-stone-900 transition-colors duration-150 hover:bg-ocre-300"
                type="submit"
              >
                Chercher
              </button>
            </Form>

            <p className="flex flex-wrap items-center gap-x-1 gap-y-2 text-sm text-brand-100">
              <span className="mr-1">Par ville :</span>
              {CITIES.map((city) => (
                <NavLink
                  key={city}
                  to={`/search-results?location=${encodeURIComponent(city)}`}
                  className="inline-flex min-h-9 items-center rounded-full border border-white/25 px-3 text-white transition-colors duration-150 hover:bg-white/10"
                >
                  {city}
                </NavLink>
              ))}
            </p>
          </div>

          <img
            src={HERO_IMAGE}
            alt="Une femme travaille sur son ordinateur portable dans un bureau partagé, ses collègues discutent en arrière-plan"
            width={960}
            height={720}
            loading="lazy"
            className="hidden aspect-[4/3] w-full rounded-xl object-cover lg:block lg:rotate-1"
          />
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-5 pt-12">
        {/* Dernières offres : le contenu le plus utile passe en premier */}
        <section aria-labelledby="offres">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 id="offres" className="text-2xl md:text-3xl">Les dernières offres</h2>
            <NavLink to="/search-results" className="text-sm font-semibold text-brand-700 hover:underline">
              Toutes les offres
            </NavLink>
          </div>

          {latestJobs.length > 0 ? (
            <ul className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
              {latestJobs.map((job: any) => (
                <JobRow key={job.id} job={job} />
              ))}
            </ul>
          ) : (
            <EmptyState title="Aucune offre en ligne pour le moment.">
              Repassez bientôt, ou créez dès maintenant votre compte pour être prêt à postuler.
            </EmptyState>
          )}

          <div className="mt-6">
            <Pagination links={links} hrefFor={(p) => `/?page=${p}`} />
          </div>
        </section>

        {/* Secteurs (catégories) en liste compacte, plus rapide à parcourir qu'une grille de cartes */}
        <section aria-labelledby="secteurs" className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="secteurs" className="text-2xl md:text-3xl">Chercher par secteur</h2>
            <p className="mt-2 text-stone-600">
              Santé, BTP, banque, agro-industrie… Choisissez votre domaine pour voir uniquement les offres qui vous concernent.
            </p>
            <NavLink to="/jobbycategory" className="mt-3 inline-block text-sm font-semibold text-brand-700 hover:underline">
              Voir tous les secteurs
            </NavLink>
          </div>

          {allCategories && allCategories.length > 0 ? (
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {allCategories.map((cat: Category) => (
                <li key={cat.id}>
                  <NavLink
                    to={`/category/${cat.id}`}
                    className="flex min-h-14 items-center gap-3 rounded-lg border border-stone-200 bg-white px-3 py-2 transition-colors duration-150 hover:border-brand-300 hover:bg-brand-50/60"
                  >
                    {cat.icon ? (
                      <img src={cat.icon} alt="" width={32} height={32} loading="lazy" className="h-8 w-8 object-contain" />
                    ) : (
                      <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-md bg-ocre-100 font-display text-ocre-700">
                        {cat.name.charAt(0)}
                      </span>
                    )}
                    <span className="font-semibold text-stone-800">{cat.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Les secteurs arrivent bientôt." />
          )}
        </section>

        {/* Entreprises les plus actives */}
        {topCompanies && topCompanies.length > 0 && (
          <section aria-labelledby="entreprises">
            <h2 id="entreprises" className="text-2xl md:text-3xl">Les entreprises qui recrutent le plus</h2>
            <p className="mt-2 text-stone-600">Classées selon le nombre de candidatures reçues.</p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {topCompanies.map((comp: any, i: number) => (
                <li key={comp.id}>
                  <NavLink
                    to={`/allcompanies/${comp.id}`}
                    className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white p-4 transition-colors duration-150 hover:border-brand-300"
                  >
                    <span className="w-5 font-display text-lg text-stone-400">{i + 1}</span>
                    <CompanyLogo src={comp.logo} name={comp.name} size={52} />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-stone-900">{comp.name}</p>
                      <p className="truncate text-sm text-stone-500">{comp.location || 'Ville non précisée'}</p>
                      <p className="text-sm text-ocre-700">
                        {comp.total_applications_count || 0} candidature{(comp.total_applications_count || 0) > 1 ? 's' : ''}
                      </p>
                    </div>
                  </NavLink>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Appel aux recruteurs */}
        <section className="flex flex-col gap-4 rounded-xl border border-ocre-200 bg-ocre-50 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-xl">
            <h2 className="text-2xl">Vous recrutez ?</h2>
            <p className="mt-1 text-stone-700">
              Inscrivez votre entreprise, publiez vos offres et recevez les CV directement dans votre espace.
              Chaque entreprise est vérifiée avant sa première publication.
            </p>
          </div>
          <NavLink
            to="/companies"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-lg bg-brand-700 px-6 font-semibold text-white transition-colors duration-150 hover:bg-brand-800"
          >
            Espace recruteur
          </NavLink>
        </section>
      </div>
    </div>
  );
};

export default Home;
