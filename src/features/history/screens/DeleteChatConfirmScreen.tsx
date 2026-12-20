import React from 'react';
import { ConfirmDeletionView } from '../../../components/common';

export interface DeleteChatConfirmScreenProps {
  onBack?: () => void;
  onClose?: () => void;
  onConfirmDelete?: () => void;
}

export function DeleteChatConfirmScreen({
  onBack,
  onClose,
  onConfirmDelete,
}: DeleteChatConfirmScreenProps): React.JSX.Element {
  return (
    <ConfirmDeletionView
      headline="Delete this chat?"
      description="The conversation and its messages will be permanently deleted."
      confirmLabel="Delete chat"
      onBack={onBack}
      onClose={onClose}
      onConfirm={() => {
        if (onConfirmDelete) {
          onConfirmDelete();
        }
      }}
      confirmTestID="delete-chat-confirm-btn"
      cancelTestID="delete-chat-cancel-btn"
    />
  );
}
