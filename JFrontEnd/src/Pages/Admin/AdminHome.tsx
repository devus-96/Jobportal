import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import { useContextHook } from '../../Context/context';
import { axiosClient } from '../../axios/axiosutils';
import { formatDate } from '../../utils/format';

type Item = { id: string | number; to: string; primary: string; secondary?: string };

const Column = ({ title, items, empty }: { title: string; items: Item[]; empty: string }) => (
  <section className="flex max-h-[520px] flex-col rounded-xl border border-stone-200 bg-white">
    <h2 className="flex items-baseline justify-between border-b border-stone-200 px-4 py-3 text-lg">
      {title} <span className="font-sans text-sm text-stone-500">{items.length}</span>
    </h2>
    {items.length > 0 ? (
      <ul className="flex-1 divide-y divide-stone-100 overflow-y-auto">
        {items.map((it) => (
          <li key={it.id}>
            <NavLink to={it.to} className="block px-4 py-3 hover:bg-brand-50/60">
              <p className="truncate font-semibold text-stone-900">{it.primary}</p>
              {it.secondary && <p className="truncate text-sm text-stone-500">{it.secondary}</p>}
            </NavLink>
          </li>
        ))}
      </ul>
    ) : (
      <p className="px-4 py-10 text-center text-sm text-stone-500">{empty}</p>
    )}
  </section>
);

const AdminHome = () => {
  const { token } = useContextHook();
  const [data, setData] = useState<{ companies: any[]; users: any[]; jobs: any[] }>({
    companies: [],
    users: [],
    jobs: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      setLoading(true);
      try {
        const [compRes, userRes, jobRes] = await Promise.all([
          axiosClient.get('/admin/allCompanies', { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: { data: [] } })),
          axiosClient.get('/admin/allUsers', { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: { data: [] } })),
          axiosClient.get('/admin/allRecentJobs', { headers: { Authorization: `Bearer ${token}` } }).catch(() => ({ data: { data: [] } })),
        ]);

        setData({
          companies: compRes.data?.data || compRes.data || [],
          users: userRes.data?.data || userRes.data || [],
          jobs: jobRes.data?.data || jobRes.data || [],
        });
      } catch (error) {
        console.error("Error fetching admin home data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, [token]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl space-y-4 p-5 md:p-8" aria-busy="true" aria-label="Chargement">
        <div className="h-8 w-64 animate-pulse rounded bg-stone-200" />
        <div className="grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse rounded-xl bg-stone-100" />)}
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Entreprises inscrites', value: data.companies.length },
    { label: 'Comptes utilisateurs', value: data.users.length },
    { label: 'Offres récentes', value: data.jobs.length },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-5 md:p-8">
      <div>
        <h1 className="text-3xl">Vue d'ensemble</h1>
        <p className="text-stone-600">L'activité de la plateforme en un coup d'œil.</p>
      </div>

      <dl className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-stone-200 bg-white p-5">
            <dt className="text-sm text-stone-500">{s.label}</dt>
            <dd className="font-display text-3xl text-stone-900">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-6 lg:grid-cols-3">
        <Column
          title="Entreprises"
          empty="Aucune entreprise inscrite pour l'instant."
          items={data.companies.map((c: any) => ({
            id: c.id,
            to: `/admin/adminspecificCompany/${c.id}`,
            primary: c.name,
            secondary: c.location || 'Ville non précisée',
          }))}
        />
        <Column
          title="Utilisateurs"
          empty="Aucun utilisateur inscrit pour l'instant."
          items={data.users.map((u: any) => ({
            id: u.id,
            to: `/admin/adminspecificUser/${u.id}`,
            primary: u.name,
            secondary: u.email,
          }))}
        />
        <Column
          title="Offres récentes"
          empty="Aucune offre récente."
          items={data.jobs.map((j: any) => ({
            id: j.id,
            to: `/admin/adminspecificJob/${j.id}`,
            primary: j.title,
            secondary: `Publiée le ${formatDate(j.created_at)}`,
          }))}
        />
      </div>
    </div>
  );
};

export default AdminHome;
