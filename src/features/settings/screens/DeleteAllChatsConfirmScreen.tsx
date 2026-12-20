import React from 'react';
import { ConfirmDeletionView } from '../../../components/common';

export interface DeleteAllChatsConfirmScreenProps {
  onBack?: () => void;
  onClose?: () => void;
  onConfirmDeleteAll?: () => void;
}

export function DeleteAllChatsConfirmScreen({
  onBack,
  onClose,
  onConfirmDeleteAll,
}: DeleteAllChatsConfirmScreenProps): React.JSX.Element {
  return (
    <ConfirmDeletionView
      headline="Delete all chats?"
      description="All saved chats will be permanently deleted. This can’t be undone."
      confirmLabel="Delete all chats"
      onBack={onBack}
      onClose={onClose}
      onConfirm={() => {
        if (onConfirmDeleteAll) {
          onConfirmDeleteAll();
        }
      }}
      confirmTestID="delete-all-chats-confirm-btn"
      cancelTestID="delete-all-chats-cancel-btn"
    />
  );
}
