import type { Feedback } from '@/types';
import { format } from 'date-fns';

export const exportToCSV = (feedbacks: Feedback[]): void => {
  const headers = ['ID', 'Date', 'Type', 'Catégorie', 'Zone', 'Priorité', 'Statut', 'Message'];
  const rows = feedbacks.map(f => [
    f.id,
    format(new Date(f.timestamp), 'dd/MM/yyyy HH:mm'),
    f.type,
    f.category,
    f.zone,
    f.priority,
    f.status,
    f.message.replace(/"/g, '""'),
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `feedbacks-${format(new Date(), 'yyyy-MM-dd')}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToJSON = (feedbacks: Feedback[]): void => {
  const jsonContent = JSON.stringify(feedbacks, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `feedbacks-${format(new Date(), 'yyyy-MM-dd')}.json`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

