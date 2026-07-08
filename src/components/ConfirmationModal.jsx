import React from 'react';
import { AlertCircle } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';

/**
 * Reusable ConfirmationModal component for critical decision dialogues
 */
const ConfirmationModal = ({
  isOpen = false,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDanger = false,
  isLoading = false,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="space-y-5 text-center">
        
        {/* Warning Icon */}
        <div className={`mx-auto h-11 w-11 rounded-full flex items-center justify-center ${
          isDanger ? 'bg-error-50 text-error-500' : 'bg-brand-50 text-brand-500'
        }`}>
          <AlertCircle className="h-6 w-6 shrink-0" />
        </div>

        {/* Description */}
        {message && (
          <p className="text-xs text-neutral-500 leading-relaxed max-w-xs mx-auto">
            {message}
          </p>
        )}

        {/* Buttons footer */}
        <div className="flex gap-2 justify-center select-none pt-2">
          <Button 
            variant="secondary" 
            size="sm" 
            onClick={onClose} 
            disabled={isLoading}
          >
            {cancelText}
          </Button>
          <Button 
            variant={isDanger ? 'danger' : 'primary'} 
            size="sm" 
            onClick={onConfirm} 
            loading={isLoading}
          >
            {confirmText}
          </Button>
        </div>

      </div>
    </Modal>
  );
};

export default ConfirmationModal;
