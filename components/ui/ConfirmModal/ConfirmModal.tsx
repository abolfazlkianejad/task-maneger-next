"use client";

import Modal from "@/components/ui/Modal/Modal";
import CustomButton from "@/components/ui/Button/Button";

interface ConfirmModalProps {
  open: boolean;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({
  open,
  title = "تأیید عملیات",
  message,
  confirmText = "تأیید",
  cancelText = "انصراف",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  return (
    <Modal open={open} onClose={onCancel}>
      <div className="space-y-6 text-center">
        <h2 className="text-lg font-bold">{title}</h2>

        <p className="text-gray-600">{message}</p>

        <div className="flex justify-center gap-4">
          <CustomButton variantStyle="outline" onClick={onCancel}>
            {cancelText}
          </CustomButton>

          <CustomButton variantStyle="outline" onClick={onConfirm}>
            {confirmText}
          </CustomButton>
        </div>
      </div>
    </Modal>
  );
}
