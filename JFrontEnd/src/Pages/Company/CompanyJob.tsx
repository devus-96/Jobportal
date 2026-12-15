import React, { useEffect, useState } from 'react';
import { useLoaderData, useNavigate, Form, NavLink } from 'react-router';
import { axiosClient } from '../../axios/axiosutils';
import type { Job, JobApplicationDataType } from '../../types/types';
import { MapPin, Wallet, CalendarDays, FileText } from 'lucide-react';
import { EmptyState, Field, inputClass } from '../../components/ui';
import { formatDate, formatFCFA } from '../../utils/format';

const APP_STATUS: Record<string, { label: string; className: string }> = {
  accepted: { label: 'Retenue', className: 'bg-brand-100 text-brand-800' },
  rejected: { label: 'Non retenue', className: 'bg-stone-100 text-stone-600' },
  pending: { label: 'À examiner', className: 'bg-ocre-100 text-ocre-700' },
};

const CompanyJob = () => {
  const jobData = useLoaderData() as any;
  const [job] = useState<Job>(jobData);
  const [jobApplication, setJobApplication] = useState<JobApplicationDataType[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleDelete = async () => {
    if (!window.confirm(`Supprimer définitivement l'offre « ${job.title} » ? Les candidatures reçues seront perdues.`)) return;
    try {
      await axiosClient.delete(`/companyJobs/${job.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      navigate("/companies/dashboard");
    } catch (err) {
      console.error(err);
      setError("La suppression n'a pas abouti. Réessayez dans un instant.");
    }
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    setError("");
    try {
      await axiosClient.put(`/jobApplication/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotice(status === 'accepted' ? 'Candidature marquée comme retenue.' : 'Candidature marquée comme non retenue.');
      fetchSpecificJobApplication();
    } catch (err) {
      console.error(err);
      setError("Le statut n'a pas pu être mis à jour. Vérifiez votre connexion et réessayez.");
    }
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const updatedData = Object.fromEntries(formData);

    try {
      await axiosClient.put(`/companyJobs/${job.id}`, updatedData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIsEditing(false);
      navigate("/companies/dashboard");
    } catch (err) {
      console.error(err);
      setError("L'offre n'a pas pu être enregistrée. Vos modifications sont toujours dans le formulaire : réessayez.");
    }
  };

  const fetchSpecificJobApplication = async () => {
    try {
      const res = await axiosClient.get(`/companyJobApplications/${job.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobApplication(res.data.data);
    } catch {
      setError("Impossible de charger les candidatures. Rechargez la page.");
    }
  };

  useEffect(() => { fetchSpecificJobApplication(); }, []);

  const deadlineValue = job.deadline ? String(job.deadline).slice(0, 10) : undefined;

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-5 py-8 pb-20">
      <NavLink to="/companies/dashboard" className="text-sm font-semibold text-brand-700 hover:underline">
        ← Tableau de bord
      </NavLink>

      {error && <p role="alert" className="rounded-lg bg-terre-50 px-4 py-3 text-sm text-terre-700">{error}</p>}
      {notice && <p role="status" className="rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-800">{notice}</p>}

      <section className="rounded-xl border border-stone-200 bg-white p-5 md:p-8">
        {isEditing ? (
          <Form onSubmit={handleUpdate} className="space-y-4">
            <h1 className="text-2xl">Modifier l'offre</h1>
            <Field label="Intitulé du poste">
              <input name="title" defaultValue={job.title} className={inputClass} required />
            </Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Salaire mensuel brut (FCFA)">
                <input name="salary" defaultValue={job.salary} type="number" min={0} inputMode="numeric" className={inputClass} />
              </Field>
              <Field label="Lieu de travail">
                <input name="location" defaultValue={job.location} className={inputClass} />
              </Field>
            </div>
            <Field label="Missions du poste">
              <textarea name="description" defaultValue={job.description} className={inputClass} rows={5} />
            </Field>
            <Field label="Profil recherché" hint="Une exigence par ligne.">
              <textarea name="requirements" defaultValue={job.requirements} className={inputClass} rows={4} />
            </Field>
            <input name="category_id" type="hidden" defaultValue={job.category_id} />
            <Field label="Date limite">
              <input name="deadline" type="date" defaultValue={deadlineValue} className={inputClass} />
            </Field>
            <div className="flex gap-2">
              <button type="submit" className="min-h-11 rounded-lg bg-brand-700 px-5 font-semibold text-white hover:bg-brand-800">
                Enregistrer
              </button>
              <button type="button" onClick={() => setIsEditing(false)} className="min-h-11 rounded-lg px-4 font-semibold text-stone-600 hover:bg-stone-100">
                Annuler
              </button>
            </div>
          </Form>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <h1 className="text-2xl md:text-3xl">{job.title}</h1>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => setIsEditing(true)} className="min-h-11 rounded-lg border border-stone-300 px-4 font-semibold text-stone-800 hover:bg-stone-50">
                  Modifier
                </button>
                <button onClick={handleDelete} className="min-h-11 rounded-lg px-4 font-semibold text-terre-600 hover:bg-terre-50">
                  Supprimer
                </button>
              </div>
            </div>

            <dl className="flex flex-wrap gap-x-8 gap-y-3 text-stone-700">
              <div className="flex items-center gap-2"><Wallet size={18} className="text-ocre-600" aria-hidden /><dt className="sr-only">Salaire</dt><dd>{formatFCFA(job.salary)}</dd></div>
              <div className="flex items-center gap-2"><MapPin size={18} className="text-ocre-600" aria-hidden /><dt className="sr-only">Lieu</dt><dd>{job.location || 'Non précisé'}</dd></div>
              <div className="flex items-center gap-2"><CalendarDays size={18} className="text-ocre-600" aria-hidden /><dt className="sr-only">Date limite</dt><dd>{job.deadline ? `Jusqu'au ${formatDate(job.deadline)}` : 'Pas de date limite'}</dd></div>
            </dl>

            <div className="grid gap-6 border-t border-stone-200 pt-6 md:grid-cols-2">
              <div>
                <h2 className="text-lg">Missions</h2>
                <p className="mt-1 whitespace-pre-line text-stone-700">{job.description || 'Pas encore de description.'}</p>
              </div>
              <div>
                <h2 className="text-lg">Profil recherché</h2>
                <p className="mt-1 whitespace-pre-line text-stone-700">{job.requirements || 'Aucune exigence précisée.'}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      <section aria-labelledby="candidatures" className="space-y-4">
        <h2 id="candidatures" className="text-2xl">
          Candidatures reçues{jobApplication.length > 0 ? ` (${jobApplication.length})` : ''}
        </h2>

        {jobApplication.length > 0 ? (
          <ul className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
            {jobApplication.map((j) => {
              const s = APP_STATUS[j.status?.toLowerCase()] ?? APP_STATUS.pending;
              return (
                <li key={j.id} className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 font-display text-brand-700">
                      {j.applier?.name?.charAt(0).toUpperCase() || '?'}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-stone-900">{j.applier?.name || 'Candidat'}</p>
                      <p className="text-sm text-stone-500">
                        {j.created_at ? `Reçue le ${formatDate(j.created_at)} · ` : ''}
                        <span className={`rounded-full px-2 py-0.5 font-semibold ${s.className}`}>{s.label}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {j.cv_path ? (
                      <a href={j.cv_path} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-stone-300 px-3 font-semibold text-stone-800 hover:bg-stone-50">
                        <FileText size={16} aria-hidden /> Voir le CV
                      </a>
                    ) : (
                      <span className="text-sm text-stone-400">Pas de CV joint</span>
                    )}
                    <button onClick={() => handleStatusUpdate(j.id, 'accepted')} className="min-h-11 rounded-lg bg-brand-700 px-3 font-semibold text-white hover:bg-brand-800">
                      Retenir
                    </button>
                    <button onClick={() => handleStatusUpdate(j.id, 'rejected')} className="min-h-11 rounded-lg px-3 font-semibold text-stone-600 hover:bg-stone-100">
                      Écarter
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <EmptyState title="Aucune candidature pour l'instant.">
            Les candidatures apparaîtront ici dès qu'une personne postulera. Une offre validée reste visible jusqu'à sa date limite.
          </EmptyState>
        )}
      </section>
    </div>
  );
};

export default CompanyJob;
