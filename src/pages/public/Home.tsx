import { Link } from 'react-router-dom';
import { Shield, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

export const Home = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          Votre voix compte
        </h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-8 max-w-2xl mx-auto">
          Partagez vos idées, signalez les problèmes et contribuez à améliorer votre environnement de travail.
          Votre feedback est anonyme et sécurisé.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/feedback">
            <Button variant="primary" className="w-full sm:w-auto">
              Partager mon feedback
              <ArrowRight className="ml-2 inline" size={20} />
            </Button>
          </Link>
          <Link to="/faq">
            <Button variant="secondary" className="w-full sm:w-auto">
              Questions fréquentes
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <Card>
          <CardBody className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-full">
                <Shield className="text-primary-600 dark:text-primary-400" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              Anonymat garanti
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              Vos contributions sont totalement anonymes. Aucune information personnelle n'est collectée ou stockée.
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-success-100 dark:bg-success-900 rounded-full">
                <CheckCircle className="text-success-600 dark:text-success-400" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              Simplicité d'usage
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              Partagez votre feedback en quelques clics via notre interface intuitive ou en scannant un QR code.
            </p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-warning-100 dark:bg-warning-900 rounded-full">
                <TrendingUp className="text-warning-600 dark:text-warning-400" size={32} />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
              Impact mesurable
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              Suivez l'évolution de vos suggestions et constatez les améliorations concrètes apportées.
            </p>
          </CardBody>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          Prêt à contribuer ?
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 mb-6 max-w-xl mx-auto">
          Votre opinion est précieuse. Partagez vos idées et aidez-nous à créer un meilleur environnement de travail.
        </p>
        <Link to="/feedback">
          <Button variant="primary">
            Commencer maintenant
            <ArrowRight className="ml-2 inline" size={20} />
          </Button>
        </Link>
      </section>
    </div>
  );
};

