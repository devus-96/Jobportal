import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { login } from '../../utils/auth';
import { useContextHook } from '../../Context/context';
import { Field, FormError, inputClass } from '../../components/ui';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { setToken, setRole } = useContextHook();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const success = await login({ email, password });

      if (success) {
        const tokenVal = localStorage.getItem('token') || "";
        const roleVal = localStorage.getItem('role') || "";

        setToken(tokenVal);
        setRole(roleVal);

        navigate(roleVal === 'admin' ? "/admin" : "/");
      } else {
        setError("Adresse e-mail ou mot de passe incorrect. Vérifiez et réessayez.");
      }
    } catch {
      setError("Impossible de joindre le serveur. Vérifiez votre connexion internet puis réessayez.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-5 py-10">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl">Content de vous revoir</h1>
          <p className="text-stone-600">Connectez-vous pour postuler et suivre vos candidatures.</p>
        </div>

        <FormError>{error}</FormError>

        <form onSubmit={handleSubmit} className="space-y-4">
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

          <Field label="Mot de passe">
            <input
              type="password"
              required
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </Field>

          <button
            type="submit"
            disabled={loading}
            className="min-h-12 w-full rounded-lg bg-brand-700 font-semibold text-white transition-colors duration-150 hover:bg-brand-800 disabled:opacity-60"
          >
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        <p className="text-sm text-stone-600">
          Pas encore de compte ?{' '}
          <Link to="/register" className="font-semibold text-brand-700 hover:underline">
            Créez-le en une minute
          </Link>
          <br />
          Vous recrutez ?{' '}
          <Link to="/companies/companylogin" className="font-semibold text-brand-700 hover:underline">
            Espace recruteur
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
