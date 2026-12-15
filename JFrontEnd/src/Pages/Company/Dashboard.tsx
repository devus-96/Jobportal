import React, { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router';
import { type Company, type Job } from '../../types/types';
import { useContextHook } from '../../Context/context';
import { getCompanyWithJob } from '../../utils/company';
import { axiosClient } from '../../axios/axiosutils';
import { Camera, Globe, MapPin } from 'lucide-react';
import { CompanyLogo, EmptyState, Field, inputClass } from '../../components/ui';
import { formatDate } from '../../utils/format';

const DEFAULT_COVER = '/images/placeholders/cover.svg';

const STATUS: Record<string, { label: string; className: string }> = {
  accepted: { label: 'Validée', className: 'bg-brand-100 text-brand-800' },
  rejected: { label: 'Refusée', className: 'bg-terre-100 text-terre-700' },
  pending: { label: 'En attente de vérification', className: 'bg-ocre-100 text-ocre-700' },
};

const StatusBadge = ({ status }: { status?: string }) => {
  const s = STATUS[status?.toLowerCase() || 'pending'] ?? STATUS.pending;
  return <span className={`inline-block rounded-full px-3 py-0.5 text-sm font-semibold ${s.className}`}>{s.label}</span>;
};

const Dashboard = () => {
  const { token, company_id } = useContextHook();
  const [companyWithJobs, setCompanyWithJobs] = useState<Company | null>(null);
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState<Job[] | null>(null);
  
  // Editing Mode State & Form Data
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    location: '',
    website: ''
  });

  // Hidden File Input References
  const [notice, setNotice] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  const coverInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!token || !company_id) return;
    
    const initDashboard = async () => {
      setLoading(true);
      try {
        const data = await getCompanyWithJob(company_id);
        if (data) {
          setCompanyWithJobs(data);
          setJobs(data.uploaded_jobs || []);
          setFormData({
            name: data.name || '',
            description: data.description || '',
            location: data.location || '',
            website: data.website || ''
          });
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    initDashboard();
  }, [token, company_id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axiosClient.put(`/companies/${company_id}`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (res.data?.data) {
        setCompanyWithJobs(res.data.data);
      } else if (companyWithJobs) {
        setCompanyWithJobs({
          ...companyWithJobs,
          ...formData
        });
      }
      
      setIsEditing(false);
      setNotice({ type: 'ok', text: 'Profil mis à jour.' });
    } catch (error) {
      console.error(error);
      setNotice({ type: 'error', text: "La mise à jour n'a pas abouti. Vérifiez votre connexion et réessayez : vos modifications sont toujours dans le formulaire." });
    }
  };

  // Handle Image Upload with Laravel Method Spoofing
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: 'background_photo' | 'logo') => {
    const file = e.target.files?.[0];
    if (!file) return;

    const imageFormData = new FormData();
    imageFormData.append(fieldName, file);
    imageFormData.append('_method', 'PUT');

    try {
      const res = await axiosClient.post(`/companies/${company_id}`, imageFormData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      if (res.data?.data) {
        setCompanyWithJobs(res.data.data);
      }
      
      setNotice({ type: 'ok', text: fieldName === 'logo' ? 'Logo mis à jour.' : 'Photo de couverture mise à jour.' });
    } catch (error) {
      console.error(error);
      setNotice({ type: 'error', text: "L'image n'a pas pu être envoyée. Essayez une image plus légère (moins de 2 Mo)." });
    } finally {
      e.target.value = '';
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl space-y-4 px-5 py-10" aria-busy="true" aria-label="Chargement du tableau de bord">
        <div className="h-40 animate-pulse rounded-xl bg-stone-200" />
        <div className="h-8 w-1/2 animate-pulse rounded bg-stone-200" />
        <div className="h-24 animate-pulse rounded-xl bg-stone-100" />
      </div>
    );
  }

  const company = companyWithJobs;

  return (
    <div className="pb-20">
      <input type="file" ref={coverInputRef} onChange={(e) => handleImageUpload(e, 'background_photo')} accept="image/*" className="hidden" />
      <input type="file" ref={logoInputRef} onChange={(e) => handleImageUpload(e, 'logo')} accept="image/*" className="hidden" />

      <div className="mx-auto max-w-5xl px-5 pt-6">
        <div className="relative">
          <img
            src={company?.background_photo || DEFAULT_COVER}
            alt=""
            width={1200}
            height={320}
            className="h-36 w-full rounded-xl object-cover md:h-52"
          />
          <button
            type="button"
            onClick={() => coverInputRef.current?.click()}
            className="absolute right-3 top-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white/90 px-3 text-sm font-semibold text-stone-800 hover:bg-white"
          >
            <Camera size={16} aria-hidden /> Changer la couverture
          </button>
        </div>

        <div className="-mt-10 flex flex-col gap-4 px-2 sm:flex-row sm:items-end">
          <div className="relative w-max">
            <CompanyLogo src={company?.logo} name={company?.name} size={96} className="border-4 border-white shadow-sm" />
            <button
              type="button"
              onClick={() => logoInputRef.current?.click()}
              aria-label="Changer le logo"
              className="absolute -bottom-1 -right-1 flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 hover:text-brand-700"
            >
              <Camera size={16} aria-hidden />
            </button>
          </div>
          <div className="space-y-1 pb-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl md:text-3xl">{company?.name}</h1>
              <StatusBadge status={company?.status} />
            </div>
            {company?.status === 'pending' && (
              <p className="text-sm text-stone-600">
                Notre équipe vérifie votre entreprise. Vos offres seront visibles dès la validation.
              </p>
            )}
          </div>
        </div>

        {notice && (
          <p
            role={notice.type === 'error' ? 'alert' : 'status'}
            className={`mt-6 rounded-lg px-4 py-3 text-sm ${notice.type === 'error' ? 'bg-terre-50 text-terre-700' : 'bg-brand-50 text-brand-800'}`}
          >
            {notice.text}
          </p>
        )}
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-10 px-5 md:grid-cols-[2fr_1fr]">
        {/* Offres publiées */}
        <section aria-labelledby="mes-offres" className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="mes-offres" className="text-2xl">
              Vos offres{jobs && jobs.length > 0 ? ` (${jobs.length})` : ''}
            </h2>
            <NavLink to="/companies/uploadJob" className="text-sm font-semibold text-brand-700 hover:underline">
              + Nouvelle offre
            </NavLink>
          </div>

          {jobs && jobs.length > 0 ? (
            <ul className="divide-y divide-stone-200 overflow-hidden rounded-xl border border-stone-200 bg-white">
              {jobs.map((j) => (
                <li key={j.id}>
                  <NavLink
                    to={`/companies/companyJobs/${j.id}`}
                    className="flex flex-col gap-2 px-4 py-4 transition-colors duration-150 hover:bg-brand-50/60 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-stone-900">{j.title}</p>
                      <p className="text-sm text-stone-500">Publiée le {formatDate(j.created_at)}</p>
                    </div>
                    <StatusBadge status={j.status} />
                  </NavLink>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Vous n'avez encore publié aucune offre." action={{ to: '/companies/uploadJob', label: 'Publier votre première offre' }}>
              Une offre précise (missions, lieu, salaire) reçoit des candidatures plus adaptées.
            </EmptyState>
          )}
        </section>

        {/* Profil de l'entreprise */}
        <section aria-labelledby="profil" className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="profil" className="text-xl">Profil public</h2>
            {!isEditing && (
              <button type="button" onClick={() => setIsEditing(true)} className="min-h-11 text-sm font-semibold text-brand-700 hover:underline">
                Modifier
              </button>
            )}
          </div>

          {!isEditing ? (
            <div className="space-y-3 text-stone-700">
              <p className="whitespace-pre-line">{company?.description || 'Ajoutez une présentation : les candidats veulent savoir chez qui ils postulent.'}</p>
              <p className="flex items-center gap-2 text-sm">
                <MapPin size={16} className="text-stone-400" aria-hidden /> {company?.location || 'Ville non précisée'}
              </p>
              <p className="flex items-center gap-2 text-sm">
                <Globe size={16} className="text-stone-400" aria-hidden />
                {company?.website ? (
                  <a href={company.website} target="_blank" rel="noreferrer" className="truncate text-brand-700 hover:underline">
                    {company.website}
                  </a>
                ) : (
                  'Pas de site web'
                )}
              </p>
            </div>
          ) : (
            <form onSubmit={handleUpdateCompany} className="space-y-4">
              <Field label="Nom de l'entreprise">
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} className={inputClass} required />
              </Field>
              <Field label="Présentation">
                <textarea name="description" value={formData.description} onChange={handleInputChange} rows={5} className={inputClass} />
              </Field>
              <Field label="Ville et quartier">
                <input type="text" name="location" value={formData.location} onChange={handleInputChange} placeholder="Ex. Yaoundé, Bastos" className={inputClass} />
              </Field>
              <Field label="Site web">
                <input type="url" name="website" value={formData.website} onChange={handleInputChange} placeholder="https://" className={inputClass} />
              </Field>
              <div className="flex gap-2">
                <button type="submit" className="min-h-11 rounded-lg bg-brand-700 px-5 font-semibold text-white hover:bg-brand-800">
                  Enregistrer
                </button>
                <button type="button" onClick={() => setIsEditing(false)} className="min-h-11 rounded-lg px-4 font-semibold text-stone-600 hover:bg-stone-100">
                  Annuler
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
