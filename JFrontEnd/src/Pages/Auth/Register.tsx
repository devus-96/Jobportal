import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { registerApi } from '../../utils/auth';
import { useContextHook } from '../../Context/context';
import { Field, FormError, inputClass } from '../../components/ui';

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password_confirmation, setPasswordConfirmation] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { setToken } = useContextHook();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== password_confirmation) {
      setError("Les deux mots de passe ne sont pas identiques.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const success = await registerApi({ name, email, password, password_confirmation });
      if (success) {
        setToken(localStorage.getItem('token') || "");
        navigate("/");
      } else {
        setError("L'inscription n'a pas abouti. Cette adresse e-mail est peut-être déjà utilisée.");
      }
    } catch {
      setError("Impossible de joindre le serveur. Vérifiez votre connexion internet puis réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-5 py-10">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl">Créer votre compte</h1>
          <p className="text-stone-600">Il vous servira à postuler et à suivre vos candidatures.</p>
        </div>

        <FormError>{error}</FormError>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Nom complet">
            <input
              type="text"
              required
              autoComplete="name"
              placeholder="Ex. Aïcha Mbarga"
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label="Adresse e-mail">
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="vous@exemple.cm"
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label="Mot de passe" hint="8 caractères minimum.">
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label="Confirmer le mot de passe">
            <input
              type="password"
              required
              autoComplete="new-password"
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              className={inputClass}
            />
          </Field>

          <button
            type="submit"
            disabled={loading}
            className="min-h-12 w-full rounded-lg bg-brand-700 font-semibold text-white transition-colors duration-150 hover:bg-brand-800 disabled:opacity-60"
          >
            {loading ? "Création du compte…" : "Créer mon compte"}
          </button>
        </form>

        <p className="text-sm text-stone-600">
          Déjà inscrit ?{' '}
          <Link to="/login" className="font-semibold text-brand-700 hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
