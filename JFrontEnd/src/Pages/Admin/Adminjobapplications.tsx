import { useLoaderData } from 'react-router';
import { User, FileText, Briefcase } from 'lucide-react';
import { Pagination } from '../../components/ui';
import { statusLabel } from '../../utils/format';

const AdminJobApplications = () => {
  const data = useLoaderData() as any;
  const applications = data?.data || [];
  const links = data?.meta?.links || [];

  const getStatusBadge = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'approved':
      case 'accepted':
        return 'bg-green-50 text-green-600 border-green-200';
      case 'rejected':
        return 'bg-red-50 text-red-600 border-red-200';
      default:
        return 'bg-yellow-50 text-yellow-600 border-yellow-200';
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-5 md:p-8">
      <div>
        <span className="px-3 py-1 bg-brand-50 text-brand-600 text-xs font-semibold rounded-full border border-brand-100 uppercase tracking-wider">
          Administration
        </span>
        <h1 className="text-3xl font-bold text-stone-900 tracking-tight mt-2">
          Candidatures
        </h1>
        <p className="text-stone-500 text-sm mt-1">
          Qui a postulé à quelle offre, avec le CV envoyé.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-stone-100 shadow-xl overflow-hidden">
        {applications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-stone-400 text-sm space-y-2">
            <Briefcase size={40} className="text-stone-300" />
            <p>Aucune candidature pour le moment.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-stone-50/70 border-b border-stone-100 text-xs font-bold text-stone-500 uppercase tracking-wider">
                    <th className="py-4 px-6">Candidat</th>
                    <th className="py-4 px-6">Offre</th>
                    <th className="py-4 px-6">Statut</th>
                    <th className="py-4 px-6">CV</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-sm">
                  {applications.map((app: any) => (
                    <tr key={app.id} className="hover:bg-stone-50/50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center text-brand-600 font-bold shrink-0 border border-brand-100">
                            {app.applier?.name ? app.applier.name.charAt(0).toUpperCase() : <User size={18} />}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-stone-900 truncate">{app.applier?.name || 'Utilisateur inconnu'}</p>
                            <p className="text-xs text-stone-400 truncate">{app.applier?.email || 'Pas d\'e-mail'}</p>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Briefcase size={16} className="text-stone-400 shrink-0" />
                          <span className="font-semibold text-stone-800 truncate max-w-xs">
                            {app.job?.title || `Offre n° ${app.job_id}`}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(app.status)}`}>
                          {statusLabel(app.status || 'pending')}
                        </span>
                      </td>

                      <td className="py-4 px-6">
                        {app.cv_path ? (
                          <a 
                            href={app.cv_path} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-50 hover:bg-brand-50 text-stone-700 hover:text-brand-600 rounded-xl border border-stone-200 hover:border-brand-200 text-xs font-semibold transition shadow-xs"
                          >
                            <FileText size={14} /> Voir le CV
                          </a>
                        ) : (
                          <span className="text-xs text-stone-400 italic">Pas de CV</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-stone-100 p-6">
              <Pagination links={links} hrefFor={(page) => `/admin/job-applications?page=${page}`} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminJobApplications;