import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import RemoveWishlistItemModal from './RemoveWishlistItemModal';
import WishlistItemTile from './WishlistItemTile';
import './WishlistItems.css';
import API_CONFIG from '../config/api';
const { getUrl } = API_CONFIG;

function WishlistItems() {
  const [wishlistItems, setWishlistItems] = useState([]);
  const { name } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const userDisplayName = user
    ? (user.name ? user.name.split(' ')[0] : user.email.split('@')[0]).toLowerCase()
    : '';
  const canDelete = userDisplayName === name.toLowerCase();

  useEffect(() => {
    const fetchWishlistItems = async () => {
      try {
        const lowercaseName = name.toLowerCase();
        const response = await fetch(`${getUrl('wishlist')}/${lowercaseName}`);
        const data = await response.json();
        const items = data.items || [];

        const initialItems = items.map((item) => ({
          ...item,
          imageUrl: null,
          isImageLoading: true,
        }));
        setWishlistItems(initialItems);

        initialItems.forEach(async (item, index) => {
          try {
            const microlinkResponse = await fetch(
              `https://api.microlink.io?url=${encodeURIComponent(item.link)}`
            );
            const microlinkData = await microlinkResponse.json();
            const imageUrl = microlinkData.data.image?.url || null;

            setWishlistItems((prevItems) => {
              const updatedItems = [...prevItems];
              updatedItems[index] = {
                ...updatedItems[index],
                imageUrl,
                isImageLoading: false,
              };
              return updatedItems;
            });
          } catch (error) {
            console.error(`Error fetching image for ${item.link}:`, error);
            setWishlistItems((prevItems) => {
              const updatedItems = [...prevItems];
              updatedItems[index] = {
                ...updatedItems[index],
                imageUrl: null,
                isImageLoading: false,
              };
              return updatedItems;
            });
          }
        });
      } catch (error) {
        console.error(`Error fetching wishlist for ${name}:`, error);
        setWishlistItems([]);
      }
    };

    fetchWishlistItems();
  }, [name]);

  const handleDeleteClick = (item) => {
    setSelectedItem(item);
    setIsRemoveModalOpen(true);
  };

  const handleCloseRemoveModal = () => {
    setIsRemoveModalOpen(false);
    setSelectedItem(null);
  };

  const handleConfirmDelete = async () => {
    const uuid = selectedItem?.id?.split('#')[1];
    if (!uuid) {
      console.error('No item ID available for deletion', selectedItem);
      handleCloseRemoveModal();
      return;
    }

    try {
      const response = await fetch(
        `${getUrl('wishlistItem')}/${uuid}`,
        {
          method: 'DELETE',
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to delete item: ${response.statusText}`);
      }

      setWishlistItems((prevItems) =>
        prevItems.filter((item) => item.id !== selectedItem.id)
      );
      handleCloseRemoveModal();
    } catch (error) {
      console.error('Error deleting wishlist item:', error);
      handleCloseRemoveModal();
    }
  };

  return (
    <div className="wishlist-items-wrapper">
      <div className="wishlist-items">
        <div className="wishlist-header">
          <h1 className="wishlist-title">{name}'s Wishlist</h1>
        </div>
        <button onClick={() => navigate('/wishlist')} className="back-button">
          Back to Participants
        </button>
        {wishlistItems.length > 0 ? (
          <div className="items-grid">
            {wishlistItems.map((wishlistItem, index) => (
              <WishlistItemTile
                key={index}
                item={wishlistItem}
                canDelete={canDelete}
                onDeleteClick={handleDeleteClick}
              />
            ))}
          </div>
        ) : (
          <p>No items found in {name}'s wishlist.</p>
        )}
        <RemoveWishlistItemModal
          isOpen={isRemoveModalOpen}
          onClose={handleCloseRemoveModal}
          onConfirm={handleConfirmDelete}
          itemName={selectedItem?.item || ''}
        />
      </div>
    </div>
  );
}

export default WishlistItems;