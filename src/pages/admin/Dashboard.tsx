import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  TrendingUp,
  Download,
  Search,
  Eye,
  Archive,
  Trash2,
} from 'lucide-react';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { useToast } from '@/components/ui/Toast';
import { storage } from '@/utils/storage';
import { exportToCSV } from '@/utils/export';
import { format, subDays, startOfDay } from 'date-fns';
import type { Feedback, FeedbackStatus, FeedbackCategory, FeedbackPriority } from '@/types';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export const Dashboard = () => {
  const { showToast } = useToast();
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(storage.getFeedbacks());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<FeedbackStatus | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<FeedbackCategory | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<FeedbackPriority | 'all'>('all');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Refresh feedbacks
  const refreshFeedbacks = () => {
    setFeedbacks(storage.getFeedbacks());
  };

  // KPIs
  const kpis = useMemo(() => {
    const total = feedbacks.length;
    const pending = feedbacks.filter(f => f.status === 'new').length;
    const resolvedThisMonth = feedbacks.filter(f => {
      if (f.status !== 'resolved') return false;
      const feedbackDate = new Date(f.timestamp);
      const monthStart = startOfDay(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
      return feedbackDate >= monthStart;
    }).length;
    
    const resolvedFeedbacks = feedbacks.filter(f => f.status === 'resolved');
    const avgProcessingTime = resolvedFeedbacks.length > 0
      ? resolvedFeedbacks.reduce((acc, f) => {
          const resolvedEntry = f.history.find(h => h.action.includes('terminé'));
          if (resolvedEntry) {
            return acc + (resolvedEntry.timestamp - f.timestamp);
          }
          return acc;
        }, 0) / resolvedFeedbacks.length / (1000 * 60 * 60 * 24)
      : 0;

    const previousTotal = total * 0.9; // Simulated
    const totalEvolution = total > 0 ? ((total - previousTotal) / previousTotal * 100).toFixed(1) : '0';

    return {
      total: { value: total, evolution: `+${totalEvolution}%` },
      pending: { value: pending, isHigh: pending > 5 },
      resolvedThisMonth: { value: resolvedThisMonth },
      avgProcessingTime: { value: avgProcessingTime.toFixed(1) },
    };
  }, [feedbacks]);

  // Charts data
  const categoryData = useMemo(() => {
    const categoryCount: Record<string, number> = {};
    feedbacks.forEach(f => {
      categoryCount[f.category] = (categoryCount[f.category] || 0) + 1;
    });
    return Object.entries(categoryCount).map(([name, value]) => ({ name, value }));
  }, [feedbacks]);

  const evolutionData = useMemo(() => {
    const days = 30;
    const data = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const count = feedbacks.filter(f => {
        const feedbackDate = new Date(f.timestamp);
        return format(feedbackDate, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd');
      }).length;
      data.push({
        date: format(date, 'dd/MM'),
        count,
      });
    }
    return data;
  }, [feedbacks]);

  const zoneData = useMemo(() => {
    const zoneCount: Record<string, number> = {};
    feedbacks.forEach(f => {
      zoneCount[f.zone] = (zoneCount[f.zone] || 0) + 1;
    });
    return Object.entries(zoneCount)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [feedbacks]);

  // Filtered feedbacks
  const filteredFeedbacks = useMemo(() => {
    return feedbacks.filter(f => {
      const matchesSearch = searchQuery === '' || 
        f.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.zone.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || f.status === statusFilter;
      const matchesCategory = categoryFilter === 'all' || f.category === categoryFilter;
      const matchesPriority = priorityFilter === 'all' || f.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    });
  }, [feedbacks, searchQuery, statusFilter, categoryFilter, priorityFilter]);

  // Pagination
  const paginatedFeedbacks = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredFeedbacks.slice(start, start + itemsPerPage);
  }, [filteredFeedbacks, currentPage]);

  const totalPages = Math.ceil(filteredFeedbacks.length / itemsPerPage);

  // Actions
  const handleBulkAction = (action: 'archive' | 'delete') => {
    if (selectedIds.size === 0) {
      showToast('Sélectionnez au moins un feedback', 'warning');
      return;
    }

    selectedIds.forEach(id => {
      if (action === 'archive') {
        storage.updateFeedback(id, { status: 'archived' });
      } else {
        storage.deleteFeedback(id);
      }
    });

    refreshFeedbacks();
    setSelectedIds(new Set());
    showToast(`${selectedIds.size} feedback(s) ${action === 'archive' ? 'archivé(s)' : 'supprimé(s)'}`, 'success');
  };

  const handleExport = () => {
    exportToCSV(filteredFeedbacks);
    showToast('Export CSV généré avec succès', 'success');
  };

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === paginatedFeedbacks.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginatedFeedbacks.map(f => f.id)));
    }
  };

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

  const getPriorityBadge = (priority: FeedbackPriority) => {
    const variants: Record<FeedbackPriority, 'success' | 'warning' | 'danger'> = {
      low: 'success',
      medium: 'warning',
      high: 'danger',
    };
    const labels: Record<FeedbackPriority, string> = {
      low: 'Basse',
      medium: 'Moyenne',
      high: 'Haute',
    };
    return <Badge variant={variants[priority]}>{labels[priority]}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">Dashboard</h1>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={handleExport}>
            <Download size={16} className="mr-2" />
            Exporter CSV
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Total contributions</p>
                <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{kpis.total.value}</p>
                <p className="text-xs text-success-600 dark:text-success-400 mt-1">{kpis.total.evolution}</p>
              </div>
              <MessageSquare className="text-primary-500" size={32} />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">En attente</p>
                <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{kpis.pending.value}</p>
                {kpis.pending.isHigh && (
                  <Badge variant="danger" className="mt-1">Attention</Badge>
                )}
              </div>
              <Clock className="text-warning-500" size={32} />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Traitées ce mois</p>
                <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{kpis.resolvedThisMonth.value}</p>
                <Badge variant="success" className="mt-1">En hausse</Badge>
              </div>
              <CheckCircle2 className="text-success-500" size={32} />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Temps moyen</p>
                <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">{kpis.avgProcessingTime.value}j</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-500 mt-1">de traitement</p>
              </div>
              <TrendingUp className="text-primary-500" size={32} />
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Répartition par catégorie</h3>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Évolution 30 derniers jours</h3>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={evolutionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#3B82F6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Top 5 zones actives</h3>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={zoneData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Contributions</h3>
            <div className="flex flex-wrap gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:flex-initial md:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" size={16} />
                <Input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as FeedbackStatus | 'all')}
                options={[
                  { value: 'all', label: 'Tous les statuts' },
                  { value: 'new', label: 'Nouveau' },
                  { value: 'in_progress', label: 'En cours' },
                  { value: 'resolved', label: 'Traité' },
                  { value: 'archived', label: 'Archivé' },
                ]}
                className="w-full md:w-48"
              />
              <Select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as FeedbackCategory | 'all')}
                options={[
                  { value: 'all', label: 'Toutes catégories' },
                  { value: 'workplace', label: 'Conditions travail' },
                  { value: 'communication', label: 'Communication' },
                  { value: 'management', label: 'Management' },
                  { value: 'it', label: 'IT' },
                  { value: 'hr', label: 'RH' },
                  { value: 'other', label: 'Autre' },
                ]}
                className="w-full md:w-48"
              />
              <Select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value as FeedbackPriority | 'all')}
                options={[
                  { value: 'all', label: 'Toutes priorités' },
                  { value: 'high', label: 'Haute' },
                  { value: 'medium', label: 'Moyenne' },
                  { value: 'low', label: 'Basse' },
                ]}
                className="w-full md:w-48"
              />
            </div>
          </div>
          {selectedIds.size > 0 && (
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                {selectedIds.size} sélectionné(s)
              </span>
              <Button variant="secondary" onClick={() => handleBulkAction('archive')}>
                <Archive size={16} className="mr-2" />
                Archiver
              </Button>
              <Button variant="danger" onClick={() => handleBulkAction('delete')}>
                <Trash2 size={16} className="mr-2" />
                Supprimer
              </Button>
            </div>
          )}
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-700">
                  <th className="text-left py-3 px-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.size === paginatedFeedbacks.length && paginatedFeedbacks.length > 0}
                      onChange={toggleSelectAll}
                      className="rounded"
                    />
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-neutral-700 dark:text-neutral-300">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-neutral-700 dark:text-neutral-300">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-neutral-700 dark:text-neutral-300">Catégorie</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-neutral-700 dark:text-neutral-300">Zone</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-neutral-700 dark:text-neutral-300">Priorité</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-neutral-700 dark:text-neutral-300">Statut</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-neutral-700 dark:text-neutral-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedFeedbacks.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-8 text-neutral-500 dark:text-neutral-400">
                      Aucun feedback trouvé
                    </td>
                  </tr>
                ) : (
                  paginatedFeedbacks.map((feedback) => (
                    <tr
                      key={feedback.id}
                      className="border-b border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.has(feedback.id)}
                          onChange={() => toggleSelect(feedback.id)}
                          className="rounded"
                        />
                      </td>
                      <td className="py-3 px-4 text-sm">
                        {format(new Date(feedback.timestamp), 'dd/MM/yyyy HH:mm')}
                      </td>
                      <td className="py-3 px-4 text-sm capitalize">{feedback.type}</td>
                      <td className="py-3 px-4 text-sm">{feedback.category}</td>
                      <td className="py-3 px-4 text-sm">{feedback.zone}</td>
                      <td className="py-3 px-4">{getPriorityBadge(feedback.priority)}</td>
                      <td className="py-3 px-4">{getStatusBadge(feedback.status)}</td>
                      <td className="py-3 px-4">
                        <Link to={`/admin/feedback/${feedback.id}`}>
                          <Button variant="secondary">
                            <Eye size={16} className="mr-1" />
                            Voir
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Page {currentPage} sur {totalPages} ({filteredFeedbacks.length} résultat(s))
              </p>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  Précédent
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  Suivant
                </Button>
              </div>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
};

