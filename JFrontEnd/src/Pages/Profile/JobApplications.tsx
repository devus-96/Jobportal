import { NavLink, useLoaderData } from 'react-router'
import type { JobApplicationDataType } from '../../types/types'
import { EmptyState } from '../../components/ui'
import { formatDate } from '../../utils/format'

// Libellés et couleurs des statuts côté candidat
const STATUS: Record<string, { label: string; className: string }> = {
  pending: { label: 'En cours d’examen', className: 'bg-ocre-100 text-ocre-700' },
  accepted: { label: 'Retenue', className: 'bg-brand-100 text-brand-800' },
  rejected: { label: 'Non retenue', className: 'bg-stone-100 text-stone-600' },
};

const JobApplications = () => {
  const data = (useLoaderData() as JobApplicationDataType[]) || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Mes candidatures</h1>
        <p className="text-stone-600">Les recruteurs mettent à jour le statut après avoir lu votre CV.</p>
      </div>

      {data.length === 0 ? (
        <EmptyState title="Vous n'avez encore postulé à aucune offre." action={{ to: '/search-results', label: 'Parcourir les offres' }} />
      ) : (
        <ul className="divide-y divide-stone-200 rounded-lg border border-stone-200">
          {data.map((j) => {
            const s = STATUS[j.status] ?? { label: j.status, className: 'bg-stone-100 text-stone-600' };
            return (
              <li key={j.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <NavLink to={`/userJobs/${j.job_id}`} className="font-semibold text-stone-900 hover:text-brand-700">
                    {j.job?.title}
                  </NavLink>
                  <p className="text-sm text-stone-500">
                    Envoyée le {formatDate(j.created_at ?? j.job?.created_at)}
                  </p>
                </div>
                <span className={`w-max rounded-full px-3 py-1 text-sm font-semibold ${s.className}`}>{s.label}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default JobApplications
