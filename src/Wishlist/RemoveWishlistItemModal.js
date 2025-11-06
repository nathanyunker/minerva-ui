import React from 'react';
import './RemoveWishlistItemModal.css';

function RemoveWishlistItemModal({ isOpen, onClose, onConfirm, itemName }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Confirm Deletion</h2>
        <p>Are you sure you want to delete "{itemName}"?</p>
        <div className="modal-buttons">
          <button className="cancel-button" onClick={onClose}>
            No, keep
          </button>
          <button className="confirm-button" onClick={onConfirm}>
            Yes, delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default RemoveWishlistItemModal;