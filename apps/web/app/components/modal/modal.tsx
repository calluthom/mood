'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ open, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-3xl p-6 max-w-221 bg-lavender-100 backdrop:bg-black/70"
    >
      <button
        onClick={onClose}
        className="absolute top-12 right-12 p-2 cursor-pointer hover:opacity-50 transition-opacity"
      >
        <Image src="/X.svg" alt="Close" width={24} height={24} />
      </button>
      <div className="pt-8">
        {children}
      </div>
    </dialog>
  );
}
