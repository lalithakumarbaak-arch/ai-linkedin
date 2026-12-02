import React from 'react';
import { Check, Plus, Sparkles, X } from 'lucide-react';

export type SkillTagVariant = 'present' | 'missing' | 'industry' | 'neutral';

interface SkillTagProps {
  label: string;
  variant?: SkillTagVariant;
  onRemove?: () => void;
  onAdd?: () => void;
}

export const SkillTag: React.FC<SkillTagProps> = ({
  label,
  variant = 'neutral',
  onRemove,
  onAdd,
}) => {
  return (
    <span className={`skill-tag skill-tag--${variant}`}>
      {variant === 'present' && <Check size={13} />}
      {variant === 'industry' && <Sparkles size={13} />}
      <span>{label}</span>
      {onAdd && (
        <button
          type="button"
          onClick={onAdd}
          aria-label={`Add ${label}`}
          title={`Add ${label} to profile`}
          style={{
            border: 'none',
            background: 'transparent',
            color: 'inherit',
            cursor: 'pointer',
            padding: 0,
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <Plus size={13} />
        </button>
      )}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${label}`}
          title={`Remove ${label}`}
          style={{
            border: 'none',
            background: 'transparent',
            color: 'inherit',
            cursor: 'pointer',
            padding: 0,
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <X size={13} />
        </button>
      )}
    </span>
  );
};
