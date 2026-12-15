import { NavLink, useLoaderData } from 'react-router'
import type { profile } from '../../types/types'

const Profile = () => {
  const profile = useLoaderData() as profile;
  const firstName = profile?.name?.split(' ')[0];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl">Bonjour {firstName}</h1>
        <p className="text-stone-600">Voici les informations liées à votre compte.</p>
      </div>
      <dl className="divide-y divide-stone-200 rounded-lg border border-stone-200">
        <div className="px-4 py-3">
          <dt className="text-sm text-stone-500">Nom complet</dt>
          <dd className="font-semibold text-stone-900">{profile.name}</dd>
        </div>
        <div className="px-4 py-3">
          <dt className="text-sm text-stone-500">Adresse e-mail</dt>
          <dd className="font-semibold text-stone-900">{profile.email}</dd>
        </div>
      </dl>
      <NavLink to="/search-results" className="inline-flex min-h-11 items-center font-semibold text-brand-700 hover:underline">
        Voir les offres du moment →
      </NavLink>
    </div>
  );
};

export default Profile
