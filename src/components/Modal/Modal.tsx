import type { ReactNode } from 'react';
import './Modal.css';

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

const Modal = ({ open, title, onClose, children }: Props) => {
  if (!open) return null;

  return (
    <div className="modal__backdrop" onClick={onClose}>
      <div className="modal__window" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h3 className="modal__title">{title}</h3>
        </div>

        <div className="modal__content">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
