export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validateFeedback = (data: {
  type?: string;
  category?: string;
  priority?: string;
  message?: string;
}): { valid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  if (!data.type) {
    errors.type = 'Le type est requis';
  }

  if (!data.category) {
    errors.category = 'La catégorie est requise';
  }

  if (!data.priority) {
    errors.priority = 'La priorité est requise';
  }

  if (!data.message || data.message.trim().length === 0) {
    errors.message = 'Le message est requis';
  } else if (data.message.length > 500) {
    errors.message = 'Le message ne doit pas dépasser 500 caractères';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

export const sanitizeInput = (input: string): string => {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
};

