import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Plus, 
  Download, 
  Printer, 
  Edit, 
  Trash2, 
  Eye,
  QrCode,
  MapPin,
  BarChart3,
} from 'lucide-react';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Modal } from '@/components/ui/Modal';
import { ConfirmModal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';
import { storage } from '@/utils/storage';
import { format } from 'date-fns';
import type { QRCode } from '@/types';

export const QRCodes = () => {
  const { showToast } = useToast();
  const [qrCodes, setQRCodes] = useState<QRCode[]>(storage.getQRCodes());
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedQR, setSelectedQR] = useState<QRCode | null>(null);
  
  const [formData, setFormData] = useState({
    zoneName: '',
    description: '',
    color: '#3B82F6',
  });

  useEffect(() => {
    refreshQRCodes();
  }, []);

  const refreshQRCodes = () => {
    setQRCodes(storage.getQRCodes());
  };

  const handleCreate = () => {
    if (!formData.zoneName.trim()) {
      showToast('Le nom de la zone est requis', 'error');
      return;
    }

    const newQR: QRCode = {
      id: `qr-${Date.now()}-${Math.random().toString(36).substring(7)}`,
      zoneName: formData.zoneName.trim(),
      description: formData.description.trim() || undefined,
      color: formData.color,
      url: `${window.location.origin}/feedback?zone=${encodeURIComponent(formData.zoneName.trim())}`,
      scans: 0,
      createdAt: Date.now(),
      isActive: true,
    };

    storage.addQRCode(newQR);
    refreshQRCodes();
    setShowCreateModal(false);
    setFormData({ zoneName: '', description: '', color: '#3B82F6' });
    showToast('QR code créé avec succès', 'success');
  };

  const handleEdit = () => {
    if (!selectedQR || !formData.zoneName.trim()) {
      showToast('Le nom de la zone est requis', 'error');
      return;
    }

    storage.updateQRCode(selectedQR.id, {
      zoneName: formData.zoneName.trim(),
      description: formData.description.trim() || undefined,
      color: formData.color,
      url: `${window.location.origin}/feedback?zone=${encodeURIComponent(formData.zoneName.trim())}`,
    });

    refreshQRCodes();
    setShowEditModal(false);
    setSelectedQR(null);
    setFormData({ zoneName: '', description: '', color: '#3B82F6' });
    showToast('QR code modifié avec succès', 'success');
  };

  const handleDelete = () => {
    if (!selectedQR) return;
    storage.deleteQRCode(selectedQR.id);
    refreshQRCodes();
    setShowDeleteModal(false);
    setSelectedQR(null);
    showToast('QR code supprimé', 'success');
  };

  const openEditModal = (qr: QRCode) => {
    setSelectedQR(qr);
    setFormData({
      zoneName: qr.zoneName,
      description: qr.description || '',
      color: qr.color,
    });
    setShowEditModal(true);
  };

  const openDeleteModal = (qr: QRCode) => {
    setSelectedQR(qr);
    setShowDeleteModal(true);
  };

  const downloadQR = (qr: QRCode, format: 'png' | 'svg') => {
    if (format === 'svg') {
      const svg = document.getElementById(`qr-svg-${qr.id}`);
      if (svg) {
        const svgData = new XMLSerializer().serializeToString(svg);
        const blob = new Blob([svgData], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `qr-${qr.zoneName.replace(/\s+/g, '-')}.svg`;
        link.click();
        URL.revokeObjectURL(url);
      }
    } else {
      // For PNG, we'd need canvas conversion - simplified for now
      showToast('Téléchargement PNG en cours de développement', 'info');
    }
  };

  const printQR = (qr: QRCode) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>QR Code - ${qr.zoneName}</title>
            <style>
              body { 
                display: flex; 
                flex-direction: column; 
                align-items: center; 
                justify-content: center; 
                height: 100vh; 
                margin: 0;
                font-family: Arial, sans-serif;
              }
              h1 { margin-bottom: 20px; }
              .qr-container { text-align: center; }
            </style>
          </head>
          <body>
            <h1>${qr.zoneName}</h1>
            ${qr.description ? `<p>${qr.description}</p>` : ''}
            <div class="qr-container">
              <svg id="qr-svg-print" xmlns="http://www.w3.org/2000/svg"></svg>
            </div>
            <script>
              // QR code would be rendered here
              window.onload = () => window.print();
            </script>
          </body>
        </html>
      `);
    }
  };

  // Statistics
  const totalScans = qrCodes.reduce((sum, qr) => sum + qr.scans, 0);
  const totalFeedbacks = storage.getFeedbacks().length;
  const conversionRate = totalScans > 0 ? ((totalFeedbacks / totalScans) * 100).toFixed(1) : '0';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">Générateur QR Codes</h1>
        <Button variant="primary" onClick={() => setShowCreateModal(true)}>
          <Plus size={16} className="mr-2" />
          Créer un QR code
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Total scans</p>
                <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{totalScans}</p>
              </div>
              <BarChart3 className="text-primary-500" size={32} />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Contributions générées</p>
                <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{totalFeedbacks}</p>
              </div>
              <QrCode className="text-success-500" size={32} />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Taux de conversion</p>
                <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{conversionRate}%</p>
              </div>
              <Eye className="text-warning-500" size={32} />
            </div>
          </CardBody>
        </Card>
      </div>

      {/* QR Codes List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {qrCodes.map((qr) => {
          const feedbacksFromZone = storage.getFeedbacks().filter(f => f.zone === qr.zoneName).length;
          return (
            <Card key={qr.id}>
              <CardBody>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin size={16} className="text-primary-500" />
                      <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">{qr.zoneName}</h3>
                    </div>
                    {qr.description && (
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">{qr.description}</p>
                    )}
                    <div className="flex gap-2 mb-2">
                      <Badge variant="primary">{qr.scans} scans</Badge>
                      <Badge variant="success">{feedbacksFromZone} feedbacks</Badge>
                    </div>
                    <p className="text-xs text-neutral-500 dark:text-neutral-500">
                      Créé le {format(new Date(qr.createdAt), 'dd/MM/yyyy')}
                    </p>
                  </div>
                </div>

                <div className="flex justify-center mb-4 p-4 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700">
                  <QRCodeSVG
                    id={`qr-svg-${qr.id}`}
                    value={qr.url}
                    size={150}
                    level="H"
                    includeMargin={true}
                    fgColor={qr.color}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => downloadQR(qr, 'svg')}
                  >
                    <Download size={14} className="mr-1" />
                    SVG
                  </Button>
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => downloadQR(qr, 'png')}
                  >
                    <Download size={14} className="mr-1" />
                    PNG
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => printQR(qr)}
                  >
                    <Printer size={14} />
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => openEditModal(qr)}
                  >
                    <Edit size={14} />
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => openDeleteModal(qr)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      {/* Create Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setFormData({ zoneName: '', description: '', color: '#3B82F6' });
        }}
        title="Créer un QR code"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Nom de la zone *"
            value={formData.zoneName}
            onChange={(e) => setFormData({ ...formData, zoneName: e.target.value })}
            placeholder="Ex: Cafétéria"
          />
          <Textarea
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Description optionnelle de la zone"
            rows={3}
          />
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Couleur
            </label>
            <input
              type="color"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="w-full h-10 rounded border border-neutral-300 dark:border-neutral-600"
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button
              variant="secondary"
              onClick={() => {
                setShowCreateModal(false);
                setFormData({ zoneName: '', description: '', color: '#3B82F6' });
              }}
            >
              Annuler
            </Button>
            <Button variant="primary" onClick={handleCreate}>
              Créer
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedQR(null);
          setFormData({ zoneName: '', description: '', color: '#3B82F6' });
        }}
        title="Modifier le QR code"
        size="md"
      >
        <div className="space-y-4">
          <Input
            label="Nom de la zone *"
            value={formData.zoneName}
            onChange={(e) => setFormData({ ...formData, zoneName: e.target.value })}
            placeholder="Ex: Cafétéria"
          />
          <Textarea
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Description optionnelle de la zone"
            rows={3}
          />
          <div>
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
              Couleur
            </label>
            <input
              type="color"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="w-full h-10 rounded border border-neutral-300 dark:border-neutral-600"
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button
              variant="secondary"
              onClick={() => {
                setShowEditModal(false);
                setSelectedQR(null);
                setFormData({ zoneName: '', description: '', color: '#3B82F6' });
              }}
            >
              Annuler
            </Button>
            <Button variant="primary" onClick={handleEdit}>
              Enregistrer
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedQR(null);
        }}
        onConfirm={handleDelete}
        title="Supprimer le QR code"
        message={`Êtes-vous sûr de vouloir supprimer le QR code "${selectedQR?.zoneName}" ? Cette action est irréversible.`}
        confirmText="Supprimer"
        variant="danger"
      />
    </div>
  );
};

