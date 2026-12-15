import { NavLink, useLoaderData } from "react-router";
import type { Job } from "../types/types";
import { EmptyState, JobRow, PageHeader } from "../components/ui";

const SelectedCategory = () => {
  const selectedCategoryJobs = useLoaderData() as any;
  const name = selectedCategoryJobs?.name;
  const jobs = (selectedCategoryJobs?.jobs as Job[]) || [];

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-5 py-10">
      <NavLink to="/jobbycategory" className="text-sm font-semibold text-brand-700 hover:underline">
        ← Tous les secteurs
      </NavLink>
      <PageHeader
        title={name}
        intro={
          jobs.length > 0
            ? `${jobs.length} offre${jobs.length > 1 ? "s" : ""} ouverte${jobs.length > 1 ? "s" : ""} dans ce secteur.`
            : undefined
        }
      />

      {jobs.length > 0 ? (
        <ul className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {jobs.map((job) => (
            <JobRow key={job.id} job={job as any} />
          ))}
        </ul>
      ) : (
        <EmptyState title="Pas d'offre dans ce secteur pour l'instant." action={{ to: "/jobbycategory", label: "Voir les autres secteurs" }}>
          Revenez dans quelques jours, ou consultez les offres des autres secteurs.
        </EmptyState>
      )}
    </div>
  );
};

export default SelectedCategory;
