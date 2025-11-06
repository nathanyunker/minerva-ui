import React, { useState } from 'react';
import './SiblingShuffle.css';
import getUrl from './config/api';

function SiblingShuffle() {
  const [siblings, setSiblings] = useState([]);

  const fetchSiblings = async () => {
    try {
      const response = await fetch(getUrl('siblingsPairs'));
      const data = await response.json();
      setSiblings(data);
    } catch (error) {
      console.error('Error fetching siblings:', error);
    }
  };

  return (
    <div className="sibling-shuffle">
      <h1>Siblings Gift Exchange</h1>
      <button onClick={fetchSiblings}>Shuffle Siblings</button>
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
    </div>
  );
}

export default SiblingShuffle;