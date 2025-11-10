import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Save, 
  Archive, 
  Copy, 
  Trash2,
  Calendar,
  Tag,
  MapPin,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Input } from '@/components/ui/Input';
import { ConfirmModal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { storage } from '@/utils/storage';
import { format } from 'date-fns';
import type { Feedback, FeedbackStatus } from '@/types';

export const FeedbackDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [status, setStatus] = useState<FeedbackStatus>('new');
  const [internalNotes, setInternalNotes] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showArchiveModal, setShowArchiveModal] = useState(false);

  useEffect(() => {
    if (id) {
      const feedbacks = storage.getFeedbacks();
      const found = feedbacks.find(f => f.id === id);
      if (found) {
        setFeedback(found);
        setStatus(found.status);
        setInternalNotes(found.internalNotes || '');
        setAssignedTo(found.assignedTo || '');
      } else {
        showToast('Feedback introuvable', 'error');
        navigate('/admin/dashboard');
      }
    }
  }, [id, navigate, showToast]);

  const handleSave = () => {
    if (!feedback || !id) return;

    const updates: Partial<Feedback> = {
      status,
      internalNotes: internalNotes || undefined,
      assignedTo: assignedTo || undefined,
    };

    // Add history entry if status changed
    if (status !== feedback.status) {
      updates.history = [
        ...feedback.history,
        {
          timestamp: Date.now(),
          action: 'Statut modifié',
          user: 'admin@feedback.com',
          details: `Passage de "${feedback.status}" à "${status}"`,
        },
      ];
    }

    storage.updateFeedback(id, updates);
    showToast('Modifications enregistrées', 'success');
    
    // Refresh feedback
    const feedbacks = storage.getFeedbacks();
    const updated = feedbacks.find(f => f.id === id);
    if (updated) setFeedback(updated);
  };

  const handleArchive = () => {
    if (!feedback || !id) return;
    storage.updateFeedback(id, {
      status: 'archived',
      history: [
        ...feedback.history,
        {
          timestamp: Date.now(),
          action: 'Archivé',
          user: 'admin@feedback.com',
          details: 'Feedback archivé',
        },
      ],
    });
    showToast('Feedback archivé', 'success');
    navigate('/admin/dashboard');
  };

  const handleDelete = () => {
    if (!id) return;
    storage.deleteFeedback(id);
    showToast('Feedback supprimé', 'success');
    navigate('/admin/dashboard');
  };

  const handleDuplicate = () => {
    if (!feedback) return;
    const newFeedback: Feedback = {
      ...feedback,
      id: `fb-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      timestamp: Date.now(),
      status: 'new',
      history: [],
    };
    storage.addFeedback(newFeedback);
    showToast('Feedback dupliqué', 'success');
    navigate(`/admin/feedback/${newFeedback.id}`);
  };

  if (!feedback) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-neutral-600 dark:text-neutral-400">Chargement...</p>
      </div>
    );
  }

  const getStatusBadge = (status: FeedbackStatus) => {
    const variants: Record<FeedbackStatus, 'primary' | 'success' | 'warning' | 'neutral'> = {
      new: 'primary',
      in_progress: 'warning',
      resolved: 'success',
      archived: 'neutral',
    };
    const labels: Record<FeedbackStatus, string> = {
      new: 'Nouveau',
      in_progress: 'En cours',
      resolved: 'Traité',
      archived: 'Archivé',
    };
    return <Badge variant={variants[status]}>{labels[status]}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const variants: Record<string, 'success' | 'warning' | 'danger'> = {
      low: 'success',
      medium: 'warning',
      high: 'danger',
    };
    const labels: Record<string, string> = {
      low: 'Basse',
      medium: 'Moyenne',
      high: 'Haute',
    };
    return <Badge variant={variants[priority]}>{labels[priority]}</Badge>;
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      idea: '💡 Idée',
      problem: '⚠️ Problème',
      question: '❓ Question',
      general: '💬 Général',
    };
    return labels[type] || type;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/admin/dashboard">
          <Button variant="secondary">
            <ArrowLeft size={16} className="mr-2" />
            Retour
          </Button>
        </Link>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={handleDuplicate}>
            <Copy size={16} className="mr-2" />
            Dupliquer
          </Button>
          <Button variant="secondary" onClick={() => setShowArchiveModal(true)}>
            <Archive size={16} className="mr-2" />
            Archiver
          </Button>
          <Button variant="danger" onClick={() => setShowDeleteModal(true)}>
            <Trash2 size={16} className="mr-2" />
            Supprimer
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">Informations</h2>
            </CardHeader>
            <CardBody className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                    <Calendar size={16} />
                    Date
                  </div>
                  <p className="font-medium">{format(new Date(feedback.timestamp), 'dd/MM/yyyy HH:mm')}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                    <Tag size={16} />
                    Type
                  </div>
                  <p className="font-medium">{getTypeLabel(feedback.type)}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                    <AlertCircle size={16} />
                    Catégorie
                  </div>
                  <p className="font-medium capitalize">{feedback.category}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mb-1">
                    <MapPin size={16} />
                    Zone
                  </div>
                  <p className="font-medium">{feedback.zone}</p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                  <MessageSquare size={16} />
                  Message
                </div>
                <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4">
                  <p className="text-neutral-900 dark:text-neutral-100 whitespace-pre-wrap">{feedback.message}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">Priorité</div>
                  {getPriorityBadge(feedback.priority)}
                </div>
                <div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-1">Statut</div>
                  {getStatusBadge(feedback.status)}
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Historique</h3>
            </CardHeader>
            <CardBody>
              {feedback.history.length === 0 ? (
                <p className="text-neutral-500 dark:text-neutral-400 text-sm">Aucun historique</p>
              ) : (
                <div className="space-y-4">
                  {feedback.history.map((entry, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-2 h-2 bg-primary-500 rounded-full mt-2" />
                        {index < feedback.history.length - 1 && (
                          <div className="w-0.5 h-full bg-neutral-200 dark:bg-neutral-700 ml-1" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-sm text-neutral-900 dark:text-neutral-100">
                            {entry.action}
                          </p>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            {format(new Date(entry.timestamp), 'dd/MM/yyyy HH:mm')}
                          </p>
                        </div>
                        {entry.details && (
                          <p className="text-sm text-neutral-600 dark:text-neutral-400">{entry.details}</p>
                        )}
                        <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-1">
                          par {entry.user}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </div>

        {/* Treatment Panel */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Traitement</h3>
            </CardHeader>
            <CardBody className="space-y-4">
              <Select
                label="Statut"
                value={status}
                onChange={(e) => setStatus(e.target.value as FeedbackStatus)}
                options={[
                  { value: 'new', label: 'Nouveau' },
                  { value: 'in_progress', label: 'En cours' },
                  { value: 'resolved', label: 'Traité' },
                  { value: 'archived', label: 'Archivé' },
                ]}
              />

              <Textarea
                label="Notes internes"
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                placeholder="Ajoutez des notes pour le traitement..."
                rows={6}
              />

              <Input
                label="Assigné à"
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                placeholder="email@example.com"
              />

              <Button variant="primary" className="w-full" onClick={handleSave}>
                <Save size={16} className="mr-2" />
                Sauvegarder
              </Button>
            </CardBody>
          </Card>

          {/* Metadata */}
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Métadonnées</h3>
            </CardHeader>
            <CardBody className="space-y-2 text-sm">
              <div>
                <span className="text-neutral-600 dark:text-neutral-400">ID :</span>
                <span className="ml-2 font-mono text-xs">{feedback.id}</span>
              </div>
              <div>
                <span className="text-neutral-600 dark:text-neutral-400">IP hashée :</span>
                <span className="ml-2 font-mono text-xs">***.***.***.***</span>
              </div>
              <div>
                <span className="text-neutral-600 dark:text-neutral-400">User-Agent :</span>
                <span className="ml-2 text-xs">Navigateur anonymisé</span>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Supprimer le feedback"
        message="Êtes-vous sûr de vouloir supprimer ce feedback ? Cette action est irréversible."
        confirmText="Supprimer"
        variant="danger"
      />

      <ConfirmModal
        isOpen={showArchiveModal}
        onClose={() => setShowArchiveModal(false)}
        onConfirm={handleArchive}
        title="Archiver le feedback"
        message="Ce feedback sera archivé et ne sera plus visible dans la liste principale."
        confirmText="Archiver"
      />
    </div>
  );
};

