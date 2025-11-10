import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/ui/Toast';

export const Login = () => {
  const navigate = useNavigate();
  const { user, login } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate('/admin/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (!email) {
      setErrors({ email: 'L\'email est requis' });
      return;
    }

    if (!password) {
      setErrors({ password: 'Le mot de passe est requis' });
      return;
    }

    setIsLoading(true);
    const success = await login(email, password);
    setIsLoading(false);

    if (success) {
      showToast('Connexion réussie !', 'success');
      navigate('/admin/dashboard');
    } else {
      setErrors({ general: 'Identifiants incorrects' });
      showToast('Identifiants incorrects', 'error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-full">
              <LogIn className="text-primary-600 dark:text-primary-400" size={32} />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center text-neutral-900 dark:text-neutral-100">
            Connexion Admin
          </h1>
        </CardHeader>
        <CardBody>
          <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4 mb-6">
            <p className="text-sm text-primary-800 dark:text-primary-200 font-medium mb-2">
              Identifiants de démonstration :
            </p>
            <div className="text-sm text-primary-700 dark:text-primary-300 space-y-1">
              <p><strong>Email :</strong> admin@feedback.com</p>
              <p><strong>Mot de passe :</strong> admin123</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.general && (
              <div className="bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800 rounded-lg p-3">
                <p className="text-sm text-danger-800 dark:text-danger-200">{errors.general}</p>
              </div>
            )}

            <div>
              <Input
                type="email"
                label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@feedback.com"
                error={errors.email}
              />
            </div>

            <div>
              <Input
                type="password"
                label="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                error={errors.password}
              />
            </div>

            <Button type="submit" variant="primary" className="w-full" isLoading={isLoading}>
              Se connecter
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
};

