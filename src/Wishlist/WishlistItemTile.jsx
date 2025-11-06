import React from 'react';
import './WishlistItemTile.css';

function WishlistItemTile({ item, canDelete, onDeleteClick }) {
  const { isImageLoading, imageUrl, item: title, link, price, notes } = item;

  return (
    <div className="wishlist-item-tile">
      {canDelete && (
        <button
          className="delete-button"
          onClick={() => onDeleteClick(item)}
          aria-label="Delete item"
        >
          ×
        </button>
      )}
      {isImageLoading ? (
        <div className="image-loading-placeholder">Loading Image...</div>
      ) : imageUrl ? (
        <img
          src={imageUrl}
          alt={title}
          className="wishlist-item-image"
          onError={(e) => (e.target.style.display = 'none')}
        />
      ) : (
        <div className="no-image-placeholder">No Image Available</div>
      )}
      <h3>
        <a href={link} target="_blank" rel="noopener noreferrer">
          {title}
        </a>
      </h3>
      <p>Price: ${parseFloat(price).toFixed(2)}</p>
      {notes && (
        <p className="wishlist-item-notes">
          <strong>Notes:</strong> {notes}
        </p>
      )}
    </div>
  );
}

export default WishlistItemTile;