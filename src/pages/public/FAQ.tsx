import { useState } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardBody } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Comment fonctionne l\'anonymat de mes contributions ?',
    answer: 'Vos contributions sont totalement anonymes. Aucune information personnelle (nom, email, adresse IP complète) n\'est collectée ou stockée. Seules les informations nécessaires au traitement de votre feedback sont conservées, et elles sont cryptées pour garantir votre confidentialité.',
  },
  {
    question: 'Qui peut voir mes contributions ?',
    answer: 'Seuls les administrateurs autorisés peuvent accéder aux contributions pour les traiter. Les autres collaborateurs ne peuvent pas voir vos feedbacks. Vos contributions restent confidentielles et sont uniquement utilisées pour améliorer l\'environnement de travail.',
  },
  {
    question: 'Quel est le délai de traitement d\'une contribution ?',
    answer: 'Le délai de traitement varie selon la priorité et la complexité de votre feedback. Les contributions à haute priorité sont généralement traitées dans les 48 heures. Les autres contributions sont traitées dans un délai de 5 à 10 jours ouvrés.',
  },
  {
    question: 'Puis-je suivre l\'état de traitement de ma contribution ?',
    answer: 'Actuellement, le suivi individuel n\'est pas disponible pour préserver l\'anonymat. Cependant, les administrateurs traitent toutes les contributions et les améliorations sont communiquées de manière générale à l\'ensemble des collaborateurs.',
  },
  {
    question: 'Mes données sont-elles sécurisées ?',
    answer: 'Oui, toutes les données sont cryptées et stockées de manière sécurisée. Nous respectons strictement les réglementations RGPD et ne partageons jamais vos informations avec des tiers. Les données sont uniquement utilisées dans le cadre de l\'amélioration de l\'environnement de travail.',
  },
  {
    question: 'Puis-je modifier ou supprimer ma contribution après l\'avoir envoyée ?',
    answer: 'Non, pour préserver l\'anonymat et l\'intégrité du système, il n\'est pas possible de modifier ou supprimer une contribution après envoi. Si vous souhaitez ajouter des informations, vous pouvez soumettre un nouveau feedback qui sera lié au précédent par notre équipe.',
  },
  {
    question: 'À quoi servent les QR codes ?',
    answer: 'Les QR codes permettent de soumettre rapidement un feedback depuis un emplacement spécifique (salle de réunion, cafétéria, etc.). En scannant le QR code, vous accédez directement au formulaire avec la zone pré-remplie, ce qui facilite l\'identification de l\'origine du feedback.',
  },
  {
    question: 'Comment sont traitées les contributions ?',
    answer: 'Les contributions sont analysées par notre équipe d\'administration. Elles sont classées par priorité et catégorie, puis assignées aux responsables concernés. Un suivi est effectué jusqu\'à la résolution ou l\'implémentation des suggestions.',
  },
  {
    question: 'Puis-je soumettre plusieurs contributions ?',
    answer: 'Oui, vous pouvez soumettre autant de contributions que vous le souhaitez. Chaque feedback est traité indépendamment. N\'hésitez pas à partager toutes vos idées et observations.',
  },
  {
    question: 'Que se passe-t-il après l\'envoi de mon feedback ?',
    answer: 'Votre feedback est immédiatement enregistré dans notre système. Il est ensuite analysé par l\'équipe d\'administration, qui détermine sa priorité et le route vers le service concerné. Vous recevrez des mises à jour générales sur les améliorations apportées.',
  },
  {
    question: 'Mes contributions sont-elles vraiment confidentielles ?',
    answer: 'Absolument. Nous avons mis en place des mesures strictes pour garantir votre anonymat. Aucune information permettant de vous identifier n\'est collectée, et tous les accès aux données sont tracés et limités aux administrateurs autorisés.',
  },
  {
    question: 'Comment puis-je contacter le support si j\'ai une question ?',
    answer: 'Pour toute question ou problème technique, vous pouvez contacter l\'équipe support via l\'adresse email dédiée ou en soumettant un feedback de type "Question" via cette plateforme. Nous répondrons dans les plus brefs délais.',
  },
];

export const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const filteredItems = FAQ_ITEMS.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-4 text-center">
          Questions fréquentes
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400 mb-8 text-center">
          Trouvez rapidement les réponses à vos questions sur notre plateforme de feedback.
        </p>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" size={20} />
            <Input
              type="text"
              placeholder="Rechercher dans les questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredItems.length === 0 ? (
            <Card>
              <CardBody className="text-center py-8">
                <p className="text-neutral-600 dark:text-neutral-400">
                  Aucune question ne correspond à votre recherche.
                </p>
              </CardBody>
            </Card>
          ) : (
            filteredItems.map((item) => {
              const originalIndex = FAQ_ITEMS.indexOf(item);
              const isOpen = openItems.has(originalIndex);
              return (
                <Card key={originalIndex}>
                  <CardBody>
                    <button
                      onClick={() => toggleItem(originalIndex)}
                      className="w-full flex items-center justify-between text-left"
                    >
                      <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 pr-4">
                        {item.question}
                      </h3>
                      {isOpen ? (
                        <ChevronUp className="text-neutral-400 flex-shrink-0" size={20} />
                      ) : (
                        <ChevronDown className="text-neutral-400 flex-shrink-0" size={20} />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-4 text-neutral-600 dark:text-neutral-400">{item.answer}</p>
                    )}
                  </CardBody>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

