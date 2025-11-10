import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { MapPin, Lock, Lightbulb, AlertTriangle, HelpCircle, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Radio } from '@/components/ui/Radio';
import { storage } from '@/utils/storage';
import { validateFeedback } from '@/utils/validation';
import { useToast } from '@/components/ui/Toast';
import type { FeedbackType, FeedbackCategory, FeedbackPriority } from '@/types';

const TYPE_OPTIONS: { value: FeedbackType; label: string; icon: typeof Lightbulb; emoji: string }[] = [
  { value: 'idea', label: 'Idée', icon: Lightbulb, emoji: '💡' },
  { value: 'problem', label: 'Problème', icon: AlertTriangle, emoji: '⚠️' },
  { value: 'question', label: 'Question', icon: HelpCircle, emoji: '❓' },
  { value: 'general', label: 'Général', icon: MessageSquare, emoji: '💬' },
];

const CATEGORY_OPTIONS = [
  { value: 'workplace', label: 'Conditions de travail' },
  { value: 'communication', label: 'Communication' },
  { value: 'management', label: 'Management' },
  { value: 'it', label: 'IT' },
  { value: 'hr', label: 'RH' },
  { value: 'other', label: 'Autre' },
];

const PRIORITY_OPTIONS: { value: FeedbackPriority; label: string; color: string; emoji: string }[] = [
  { value: 'low', label: 'Basse', color: 'success', emoji: '🟢' },
  { value: 'medium', label: 'Moyenne', color: 'warning', emoji: '🟡' },
  { value: 'high', label: 'Haute', color: 'danger', emoji: '🔴' },
];

export const Feedback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const zoneParam = searchParams.get('zone');

  const [zone, setZone] = useState<{ name: string; description?: string } | null>(null);
  const [type, setType] = useState<FeedbackType | ''>('');
  const [category, setCategory] = useState<FeedbackCategory | ''>('');
  const [priority, setPriority] = useState<FeedbackPriority | ''>('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (zoneParam) {
      const qrCodes = storage.getQRCodes();
      const qrCode = qrCodes.find(q => q.zoneName === zoneParam);
      if (qrCode) {
        setZone({ name: qrCode.zoneName, description: qrCode.description });
        storage.incrementQRScan(qrCode.zoneName);
      } else {
        setZone({ name: decodeURIComponent(zoneParam) });
      }
    }
  }, [zoneParam]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateFeedback({ type, category, priority, message });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const feedback = {
        id: `fb-${Date.now()}-${Math.random().toString(36).substring(7)}`,
        timestamp: Date.now(),
        type: type as FeedbackType,
        category: category as FeedbackCategory,
        zone: zone?.name || 'Non spécifiée',
        priority: priority as FeedbackPriority,
        message: message.trim(),
        status: 'new' as const,
        history: [],
      };

      storage.addFeedback(feedback);
      showToast('Votre feedback a été envoyé avec succès !', 'success');
      setIsSubmitted(true);

      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (error) {
      showToast('Une erreur est survenue. Veuillez réessayer.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto">
          <CardBody className="text-center py-12">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-success-100 dark:bg-success-900 rounded-full">
                <CheckCircle2 className="text-success-600 dark:text-success-400" size={48} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
              Merci pour votre contribution !
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              Votre feedback a été enregistré avec succès. Il sera traité par notre équipe.
            </p>
            <p className="text-sm text-neutral-500 dark:text-neutral-500">
              Redirection automatique dans quelques secondes...
            </p>
          </CardBody>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        {zone && (
          <Card className="mb-6">
            <CardBody>
              <div className="flex items-start gap-3">
                <MapPin className="text-primary-500 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                    📍 {zone.name}
                  </h3>
                  {zone.description && (
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                      {zone.description}
                    </p>
                  )}
                </div>
              </div>
            </CardBody>
          </Card>
        )}

        <Card>
          <CardBody>
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
              Partagez votre feedback
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3">
                  Type de feedback *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {TYPE_OPTIONS.map((option) => (
                      <Radio
                        key={option.value}
                        name="type"
                        value={option.value}
                        checked={type === option.value}
                        onChange={(e) => {
                          setType(e.target.value as FeedbackType);
                          setErrors({ ...errors, type: '' });
                        }}
                        label={`${option.emoji} ${option.label}`}
                      />
                  ))}
                </div>
                {errors.type && (
                  <p className="mt-1 text-sm text-danger-600 dark:text-danger-400">{errors.type}</p>
                )}
              </div>

              {/* Category */}
              <Select
                label="Catégorie *"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value as FeedbackCategory);
                  setErrors({ ...errors, category: '' });
                }}
                options={CATEGORY_OPTIONS}
                error={errors.category}
              />

              {/* Priority */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3">
                  Priorité *
                </label>
                <div className="flex gap-3">
                  {PRIORITY_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setPriority(option.value);
                        setErrors({ ...errors, priority: '' });
                      }}
                      className={`flex-1 px-4 py-3 rounded-lg border-2 transition-colors ${
                        priority === option.value
                          ? `border-${option.color}-500 bg-${option.color}-50 dark:bg-${option.color}-900`
                          : 'border-neutral-300 dark:border-neutral-600 hover:border-primary-500'
                      }`}
                    >
                      <span className="text-2xl mb-1 block">{option.emoji}</span>
                      <span className="text-sm font-medium">{option.label}</span>
                    </button>
                  ))}
                </div>
                {errors.priority && (
                  <p className="mt-1 text-sm text-danger-600 dark:text-danger-400">{errors.priority}</p>
                )}
              </div>

              {/* Message */}
              <Textarea
                label="Message *"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setErrors({ ...errors, message: '' });
                }}
                placeholder="Décrivez votre feedback en détail..."
                maxLength={500}
                showCounter
                rows={6}
                error={errors.message}
              />

              {/* Anonymity Notice */}
              <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Lock className="text-primary-600 dark:text-primary-400 mt-0.5" size={20} />
                  <div>
                    <h4 className="font-medium text-primary-900 dark:text-primary-100 mb-1">
                      Anonymat garanti
                    </h4>
                    <p className="text-sm text-primary-700 dark:text-primary-300">
                      Votre feedback est totalement anonyme. Aucune information personnelle n'est collectée.
                    </p>
                  </div>
                </div>
              </div>

              <Button type="submit" variant="primary" className="w-full" isLoading={isSubmitting}>
                Envoyer mon feedback
              </Button>
            </form>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

