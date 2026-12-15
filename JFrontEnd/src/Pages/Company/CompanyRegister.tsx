import { Form, Link, useActionData, useNavigation } from 'react-router';
import { Field, FormError, inputClass } from '../../components/ui';

const fileClass =
  'block w-full text-sm text-stone-600 file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:font-semibold file:text-brand-800';

const CompanyRegister = () => {
  // L'action renvoie les erreurs de validation Laravel ({ message, errors }) en cas d'échec
  const result = useActionData() as { message?: string; errors?: Record<string, string[]> } | undefined;
  const firstErrors = result?.errors ? Object.values(result.errors).flat().slice(0, 3) : [];
  const submitting = useNavigation().state === 'submitting';

  return (
    <div className="mx-auto max-w-2xl px-5 py-10">
      <div className="space-y-1">
        <h1 className="text-3xl">Inscrire votre entreprise</h1>
        <p className="text-stone-600">
          Notre équipe vérifie chaque inscription avant la première publication. Vous pouvez préparer vos offres en attendant.
        </p>
      </div>

      {result && (
        <div className="mt-6">
          <FormError>
            {firstErrors.length > 0 ? firstErrors.join(' ') : "L'inscription n'a pas abouti. Vérifiez les champs et réessayez."}
          </FormError>
        </div>
      )}

      <Form method="post" encType="multipart/form-data" className="mt-8 space-y-8">
        <fieldset className="space-y-4">
          <legend className="mb-2 font-display text-lg text-stone-900">L'entreprise</legend>
          <Field label="Nom de l'entreprise">
            <input type="text" name="name" required placeholder="Ex. Boulangerie du Littoral" className={inputClass} />
          </Field>
          <Field label="Présentation" hint="Ce que fait l'entreprise, sa taille, ce qui la rend agréable à rejoindre.">
            <textarea name="description" rows={4} required className={inputClass} />
          </Field>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Ville et quartier">
              <input type="text" name="location" placeholder="Ex. Douala, Akwa" className={inputClass} />
            </Field>
            <Field label="Site web (facultatif)">
              <input type="url" name="website" placeholder="https://" className={inputClass} />
            </Field>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Logo" hint="Image carrée de préférence, moins de 1 Mo.">
              <input type="file" name="logo" accept="image/*" className={fileClass} />
            </Field>
            <Field label="Photo de couverture (facultatif)" hint="Vos locaux ou votre équipe, plutôt qu'une image de banque.">
              <input type="file" name="background_photo" accept="image/*" className={fileClass} />
            </Field>
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="mb-2 font-display text-lg text-stone-900">Votre accès</legend>
          <Field label="Adresse e-mail professionnelle">
            <input type="email" name="email" required autoComplete="email" className={inputClass} />
          </Field>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Mot de passe" hint="8 caractères minimum.">
              <input type="password" name="password" required minLength={8} autoComplete="new-password" className={inputClass} />
            </Field>
            <Field label="Confirmer le mot de passe">
              <input type="password" name="password_confirmation" required autoComplete="new-password" className={inputClass} />
            </Field>
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={submitting}
          className="min-h-12 w-full rounded-lg bg-brand-700 font-semibold text-white transition-colors duration-150 hover:bg-brand-800 disabled:opacity-60"
        >
          {submitting ? 'Envoi en cours…' : "Envoyer l'inscription"}
        </button>
        <p className="text-sm text-stone-600">
          Déjà inscrit ?{' '}
          <Link to="/companies/companylogin" className="font-semibold text-brand-700 hover:underline">Se connecter</Link>
        </p>
      </Form>
    </div>
  );
};

export default CompanyRegister;
