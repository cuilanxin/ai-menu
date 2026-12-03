import React from 'react'
import styles from './index.module.less'

interface ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  children?: React.ReactNode;
}
function Modal(props: ModalProps) {
  const { open, onCancel, title, confirmText = "确定", cancelText = "取消", onConfirm, children } = props;

  if(!open) return null;

  return (
    <div className={styles.modalMask} onClick={() => onCancel()}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.modalTitle}>{title}</div>
        <div className={styles.modalContent}>{children}</div>
        <div className={styles.modalActions}>
          <button className={styles.modalBtn} onClick={() => onCancel()}>
            {cancelText}
          </button>
          <button
            className={`${styles.modalBtn} ${styles.modalPrimary}`}
            onClick={() => {
              onConfirm && onConfirm();
              // setLoggedOut(true);
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Modal
