import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { login } from '../../utils/auth';
import { useContextHook } from '../../Context/context';
import { axiosClient } from '../../axios/axiosutils';
import { Field, FormError, inputClass } from '../../components/ui';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { setToken, setCompanyId, setRole } = useContextHook();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const success = await login({ email, password });

      if (success) {
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('role');

        if (token) setToken(token);
        if (role) setRole(role);
        localStorage.removeItem('role');

        if (role === "employer") {
          try {
            const res = await axiosClient.get("/companyId", {
              headers: { Authorization: `Bearer ${token}` }
            });
            setCompanyId(res.data.company_id);
            navigate("/companies/dashboard");
          } catch (err) {
            console.error("Failed to fetch company details", err);
            setError("Connexion réussie, mais impossible de charger votre entreprise. Rechargez la page.");
          }
        } else {
          navigate("/");
        }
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
          <h1 className="text-3xl">Connexion recruteur</h1>
          <p className="text-stone-600">Retrouvez vos offres et les candidatures reçues.</p>
        </div>

        <FormError>{error}</FormError>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Adresse e-mail">
            <input type="email" required autoComplete="email" onChange={(e) => setEmail(e.target.value)} className={inputClass} />
          </Field>
          <Field label="Mot de passe">
            <input type="password" required autoComplete="current-password" onChange={(e) => setPassword(e.target.value)} className={inputClass} />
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
          Votre entreprise n'est pas encore inscrite ?{' '}
          <Link to="/companies/companyregister" className="font-semibold text-brand-700 hover:underline">
            Inscrivez-la
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
