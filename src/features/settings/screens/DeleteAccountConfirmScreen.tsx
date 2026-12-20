import React from 'react';
import { ConfirmDeletionView } from '../../../components/common';

export interface DeleteAccountConfirmScreenProps {
  onBack?: () => void;
  onClose?: () => void;
  onConfirmDeleteAccount?: () => void;
}

export function DeleteAccountConfirmScreen({
  onBack,
  onClose,
  onConfirmDeleteAccount,
}: DeleteAccountConfirmScreenProps): React.JSX.Element {
  return (
    <ConfirmDeletionView
      headline={'Delete your\naccount?'}
      description="Your account and all chat data will be permanently deleted. This can’t be undone."
      confirmLabel="Delete account"
      onBack={onBack}
      onClose={onClose}
      onConfirm={() => {
        if (onConfirmDeleteAccount) {
          onConfirmDeleteAccount();
        }
      }}
      confirmTestID="delete-account-confirm-btn"
      cancelTestID="delete-account-cancel-btn"
    />
  );
}
