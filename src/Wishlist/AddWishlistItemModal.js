import React, { useState, useContext  } from 'react';
import { toast } from 'react-toastify';
import { AuthContext } from '../AuthContext';
import './AddWishlistItemModal.css';
import API_CONFIG from '../config/api';
const { getUrl } = API_CONFIG;

function AddWishlistItemModal({ isOpen, onClose }) {
	const [item, setItem] = useState('');
	const [link, setLink] = useState('');
	const [price, setPrice] = useState('');
	const [notes, setNotes] = useState('');
	const { user } = useContext(AuthContext);

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!user) {
			toast.error('You must be logged in to add an item.', {
			  position: "top-center",
			  autoClose: 3000,
			  hideProgressBar: false,
			  closeOnClick: true,
			  pauseOnHover: true,
			  draggable: true,
			  progress: undefined,
			});
			return;
		}

		const payload = {
			item,
			link,
			price: parseFloat(price),
			notes,
			name: (user.name ? user.name.split(' ')[0] : user.email.split('@')[0]).toLowerCase()
		};

		try {
			const response = await fetch(getUrl('wishlistItem'), {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(payload),
			});

			if (!response.ok) {
				throw new Error('Failed to add item to wishlist');
			}

			toast.success('Item added to wishlist successfully!', {
				position: "top-center",
				autoClose: 3000,
				hideProgressBar: true,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				progress: undefined,
			});

			handleClose();
		} catch (error) {
			console.error('Error submitting wishlist item:', error);

			toast.error('Error adding item. Please try again.', {
				position: "top-center",
				autoClose: 3000,
				hideProgressBar: true,
				closeOnClick: true,
				pauseOnHover: true,
				draggable: true,
				progress: undefined,
			});
		}
	};

	const handleClose = () => {
		setItem('');
		setLink('');
		setPrice('');
		setNotes('');
		onClose();
	};

	if (!isOpen) return null;

	return (
		<div className="modal-overlay">
			<div className="modal">
				<h2 className="modal-title">Add an item to your wishlist</h2>
				<form onSubmit={handleSubmit}>
					<div className="modal-input-group">
						<label htmlFor="item">Item</label>
						<input
							type="text"
							id="item"
							value={item}
							onChange={(e) => setItem(e.target.value)}
							placeholder="Enter item name"
							required
						/>
					</div>
					<div className="modal-input-group">
						<label htmlFor="link">Link</label>
						<input
							type="url"
							id="link"
							value={link}
							onChange={(e) => setLink(e.target.value)}
							placeholder="Enter URL"
							required
						/>
					</div>
					<div className="modal-input-group">
						<label htmlFor="price">Price</label>
						<input
							type="number"
							id="price"
							value={price}
							onChange={(e) => setPrice(e.target.value)}
							placeholder="Enter price"
							step="0.01"
							min="0"
							required
						/>
					</div>
					<div className="modal-input-group">
						<label htmlFor="notes">Notes (Optional)</label>
						<textarea
							id="notes"
							value={notes}
							onChange={(e) => setNotes(e.target.value)}
							placeholder="Add any notes (e.g., size, color, etc.)"
							rows="3"
						/>
					</div>
					<div className="modal-buttons">
						<button type="button" className="modal-close-button" onClick={handleClose}>
							Cancel
						</button>
						<button type="submit" className="modal-submit-button">
							Submit
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}

export default AddWishlistItemModal;