import { Link } from 'react-router-dom';
import { Shield, Lock } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-700 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">Feedback Hub</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Plateforme de gestion de feedback interne pour améliorer continuellement votre environnement de travail.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">Liens utiles</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/feedback" className="text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400">
                  Partager un feedback
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400">
                  Questions fréquentes
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4 flex items-center gap-2">
              <Shield size={16} />
              Confidentialité & RGPD
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
              Vos contributions sont anonymes et sécurisées. Nous respectons votre vie privée et les réglementations RGPD.
            </p>
            <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-500">
              <Lock size={12} />
              <span>Données cryptées et anonymisées</span>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-neutral-200 dark:border-neutral-700 text-center text-sm text-neutral-600 dark:text-neutral-400">
          <p>&copy; {new Date().getFullYear()} Feedback Hub. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

