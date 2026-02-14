import React, { useState } from 'react';
import './SiblingShuffle.css';
import API_CONFIG from './config/api';
const { getUrl } = API_CONFIG;

function SiblingShuffle() {
  const [siblings, setSiblings] = useState([]);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [isCurrentExchangeLoaded, setIsCurrentExchangeLoaded] = useState(false);
  const [hasShuffled, setHasShuffled] = useState(false); // new: tracks if user shuffled

  const currentYear = new Date().getFullYear();

  const fetchSiblings = async () => {
    try {
      const response = await fetch(getUrl('participantShuffle'));
      const data = await response.json();
      setSiblings(data);
      setHasShuffled(true);                   // allow save
      setIsCurrentExchangeLoaded(false);      // reset delete flag
    } catch (error) {
      console.error('Error fetching siblings:', error);
    }
  };

  const fetchCurrentExchange = async () => {
    try {
      const response = await fetch(`${getUrl('participantExchange')}/${currentYear}`);
      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Fetch failed: ${response.status} ${text}`);
      }
      const data = await response.json();
      console.log('Current exchange data:', data);
      setSiblings(data.pairs || data); // handle both structures if needed
      setIsCurrentExchangeLoaded(true);
      setHasShuffled(false); // viewing saved → no save button
    } catch (error) {
      console.error('Error fetching current exchange:', error);
      setIsCurrentExchangeLoaded(false);
    }
  };

  const openSaveModal = () => {
    setSelectedYear(currentYear);
    setShowSaveModal(true);
  };

  const closeSaveModal = () => {
    setShowSaveModal(false);
  };

  const saveExchange = async () => {
    try {
      const payload = {
        year: selectedYear,
        pairs: siblings.map(({ gifter, recipient }) => ({ gifter, recipient })),
      };

      const response = await fetch(getUrl('participantExchange'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Save failed: ${response.status} ${text}`);
      }

      console.log('Exchange saved successfully');
      setShowSaveModal(false);
      setHasShuffled(false); // after save, hide save button again
    } catch (error) {
      console.error('Error saving exchange:', error);
    }
  };

  const openDeleteModal = () => {
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
  };

  const deleteCurrentExchange = async () => {
    try {
      const response = await fetch(`${getUrl('participantExchange')}/${currentYear}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Delete failed: ${response.status} ${text}`);
      }

      console.log('Current exchange deleted successfully');
      setSiblings([]);
      setIsCurrentExchangeLoaded(false);
      setShowDeleteModal(false);
    } catch (error) {
      console.error('Error deleting current exchange:', error);
    }
  };

  return (
    <div className="sibling-shuffle">
      <h1>Siblings Gift Exchange</h1>

      <div
        style={{
          display: 'flex',
          gap: '24px',                    // increased spacing
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '16px',
          flexWrap: 'wrap',               // helps on smaller screens
        }}
      >
        <button onClick={fetchSiblings}>Shuffle Siblings</button>

        <button onClick={fetchCurrentExchange}>View Current Exchange</button>

        {hasShuffled && siblings.length > 0 && (
          <button
            onClick={openSaveModal}
            style={{ background: '#27ae60', color: '#fff' }} // optional: nicer green for save
          >
            Save Exchange
          </button>
        )}

        {isCurrentExchangeLoaded && siblings.length > 0 && (
          <button
            onClick={openDeleteModal}
            style={{ background: '#e74c3c', color: '#fff' }}
          >
            Delete Exchange
          </button>
        )}
      </div>

      <div className="siblings-container">
        {siblings.length > 0 ? (
          <table className="siblings-table">
            <thead>
              <tr>
                <th>Gifter</th>
                <th>Recipient</th>
              </tr>
            </thead>
            <tbody>
              {siblings.map((sibling, index) => (
                <tr key={index}>
                  <td>{sibling.gifter}</td>
                  <td>{sibling.recipient}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Click the button to load the siblings data.</p>
        )}
      </div>

      {/* Save Modal */}
      {showSaveModal && (
        <div className="save-modal-overlay" style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div className="save-modal" style={{
            background: '#fff', padding: '20px', borderRadius: '6px',
            width: '320px', maxWidth: '90%'
          }}>
            <h2 style={{ marginTop: 0 }}>Save this Exchange?</h2>
            <div style={{ marginBottom: '12px', padding: '6px 0' }}>
              <p style={{ margin: 0, marginBottom: '8px', color: '#333' }}>
                Please select the year for this Exchange
              </p>
              <input
                type="number"
                value={selectedYear}
                onChange={e => setSelectedYear(e.target.value === '' ? '' : Number(e.target.value))}
                style={{
                  width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #d0d7de',
                  boxSizing: 'border-box', background: '#fff', height: '40px'
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={closeSaveModal}
                style={{ background: '#e74c3c', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '6px' }}
              >
                Cancel
              </button>
              <button
                onClick={saveExchange}
                style={{ background: '#2d8cf0', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: '6px' }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="delete-modal-overlay" style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', zIndex: 1100
        }}>
          <div className="delete-modal" style={{
            background: '#fff', padding: '24px', borderRadius: '8px',
            width: '320px', maxWidth: '90%', textAlign: 'center'
          }}>
            <h2 style={{ marginTop: 0, color: '#c0392b' }}>Are You Sure?</h2>
            <p style={{ margin: '16px 0 24px' }}>
              This will permanently delete the current {currentYear} exchange.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <button
                onClick={closeDeleteModal}
                style={{
                  background: '#7f8c8d', color: '#fff', border: 'none',
                  padding: '10px 20px', borderRadius: '6px', cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={deleteCurrentExchange}
                style={{
                  background: '#c0392b', color: '#fff', border: 'none',
                  padding: '10px 20px', borderRadius: '6px', cursor: 'pointer'
                }}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SiblingShuffle;