import React from 'react';
import { useModal } from '../../context/ModalContext';

const Toast = () => {
  const { toastMessage, toastVisible } = useModal();

  return (
    <div className={`toast ${toastVisible ? 'show' : ''}`} id="toast">
      {toastMessage}
    </div>
  );
};

export default Toast;
