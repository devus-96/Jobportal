import { Form, useActionData, useLoaderData, useNavigation } from 'react-router';
import type { Category } from '../../types/types';
import { Field, FormError, inputClass } from '../../components/ui';

const UploadJob = () => {
  const allcategories = (useLoaderData() as Category[]) || [];
  const result = useActionData() as { message?: string; errors?: Record<string, string[]> } | undefined;
  const firstErrors = result?.errors ? Object.values(result.errors).flat().slice(0, 3) : [];
  const submitting = useNavigation().state === 'submitting';

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-5 py-10 lg:grid-cols-[1fr_280px]">
      <div>
        <div className="space-y-1">
          <h1 className="text-3xl">Publier une offre</h1>
          <p className="text-stone-600">L'offre sera relue par notre équipe avant d'être visible par les candidats.</p>
        </div>

        {result && (
          <div className="mt-6">
            <FormError>
              {firstErrors.length > 0 ? firstErrors.join(' ') : "L'offre n'a pas pu être enregistrée. Vérifiez les champs et réessayez."}
            </FormError>
          </div>
        )}

        <Form method="post" className="mt-8 space-y-5">
          <Field label="Intitulé du poste">
            <input type="text" name="title" required placeholder="Ex. Comptable confirmé(e), Délégué(e) médical(e)" className={inputClass} />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Salaire mensuel brut (FCFA)" hint="Un salaire affiché attire plus de candidatures sérieuses.">
              <input type="number" name="salary" required min={0} step={5000} inputMode="numeric" placeholder="Ex. 250000" className={inputClass} />
            </Field>
            <Field label="Lieu de travail">
              <input type="text" name="location" required placeholder="Ex. Douala, Bonanjo" className={inputClass} />
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Secteur">
              <select name="category_id" required className={inputClass} defaultValue="">
                <option value="" disabled>Choisir un secteur</option>
                {allcategories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </Field>
            <Field label="Date limite de candidature">
              <input type="date" name="deadline" required className={inputClass} />
            </Field>
          </div>

          <Field label="Missions du poste" hint="Ce que la personne fera au quotidien, avec qui, et dans quelles conditions.">
            <textarea name="description" rows={5} required className={inputClass} />
          </Field>

          <Field label="Profil recherché" hint="Une exigence par ligne : diplôme, années d'expérience, langues (français, anglais), permis…">
            <textarea name="requirements" rows={4} required className={inputClass} />
          </Field>

          <button
            type="submit"
            disabled={submitting}
            className="min-h-12 w-full rounded-lg bg-brand-700 font-semibold text-white transition-colors duration-150 hover:bg-brand-800 disabled:opacity-60 sm:w-auto sm:px-8"
          >
            {submitting ? 'Envoi en cours…' : "Envoyer l'offre pour validation"}
          </button>
        </Form>
      </div>

      <aside className="h-max rounded-xl border border-ocre-200 bg-ocre-50 p-5 text-sm text-stone-700 lg:sticky lg:top-20">
        <p className="font-display text-lg text-stone-900">Une bonne offre, c'est…</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-ocre-600">
          <li>un intitulé que les candidats tapent vraiment (« chauffeur poids lourd », pas « opérateur logistique mobile ») ;</li>
          <li>le quartier ou la zone, pour que chacun sache s'il peut s'y rendre ;</li>
          <li>un salaire indiqué, même sous forme de fourchette dans la description ;</li>
          <li>des exigences réalistes : seulement ce qui est indispensable.</li>
        </ul>
      </aside>
    </div>
  );
};

export default UploadJob;
