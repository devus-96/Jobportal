import { NavLink } from 'react-router';

const STEPS = [
  {
    title: 'Inscrivez votre entreprise',
    text: 'Nom, description, ville, logo. Comptez cinq minutes.',
  },
  {
    title: 'Nous vérifions votre profil',
    text: "Notre équipe valide chaque entreprise avant sa première offre, pour que les candidats puissent vous faire confiance.",
  },
  {
    title: 'Publiez et recevez les CV',
    text: 'Chaque offre est relue avant publication. Les candidatures arrivent dans votre tableau de bord, prêtes à être triées.',
  },
];

const CompanyHome = () => {
  return (
    <div className="pb-20">
      <section className="relative overflow-hidden bg-brand-800 text-white">
        <div aria-hidden className="motif-ndop absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto max-w-5xl space-y-6 px-5 py-14 md:py-20">
          <p className="font-semibold text-ocre-300">Espace recruteur</p>
          <h1 className="max-w-2xl text-4xl text-white md:text-5xl">
            Publiez vos offres et recevez les CV au même endroit.
          </h1>
          <p className="max-w-xl text-lg text-brand-100">
            Fini les piles de dossiers papier et les CV perdus dans WhatsApp : chaque candidature est rattachée à son offre,
            avec le CV joint.
          </p>
          <div className="flex flex-wrap gap-3">
            <NavLink
              to="/companies/companyregister"
              className="inline-flex min-h-12 items-center rounded-lg bg-ocre-400 px-6 font-semibold text-stone-900 transition-colors duration-150 hover:bg-ocre-300"
            >
              Inscrire mon entreprise
            </NavLink>
            <NavLink
              to="/companies/companylogin"
              className="inline-flex min-h-12 items-center rounded-lg border border-white/30 px-6 font-semibold text-white transition-colors duration-150 hover:bg-white/10"
            >
              J'ai déjà un compte
            </NavLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pt-14">
        <h2 className="text-2xl md:text-3xl">Comment ça marche</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t-2 border-ocre-400 pt-4">
              <span className="font-display text-3xl text-ocre-600">{i + 1}</span>
              <h3 className="mt-2 text-lg">{step.title}</h3>
              <p className="mt-1 text-stone-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};

export default CompanyHome;
