import React, { useState, useEffect, useCallback } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

function App() {
  const [scanHistory, setScanHistory] = useState([]);
  const [inventory, setInventory] = useState({
    "6151100020138": { name: "Maltina 33cl", stock: 24 },
    "1234567890": { name: "Sample Bread", stock: 10 }
  });

  // 1. handleScan is defined BEFORE useEffect to fix the hoisting error
  const handleScan = useCallback((barcode) => {
    setScanHistory(prev => [barcode, ...prev].slice(0, 5));

    if (inventory[barcode]) {
      setInventory(prev => ({
        ...prev,
        [barcode]: { ...prev[barcode], stock: Math.max(0, prev[barcode].stock - 1) }
      }));
    } else {
      const name = prompt(`Unknown Barcode: ${barcode}. Enter product name:`);
      if (name) {
        setInventory(prev => ({
          ...prev,
          [barcode]: { name, stock: 10 }
        }));
      }
    }
  }, [inventory]);

  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", {
      fps: 10,
      qrbox: { width: 250, height: 150 },
      rememberLastUsedCamera: true
    });

    scanner.render(
      (decodedText) => handleScan(decodedText),
      () => { /* Ignore errors to keep console clean */ }
    );

    return () => {
      scanner.clear().catch(err => console.error("Scanner clear error", err));
    };
  }, [handleScan]);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px', margin: 'auto' }}>
      <h2 style={{ textAlign: 'center' }}>Oga Scanner Test</h2>
      
      <div id="reader" style={{ border: '2px solid #333', borderRadius: '8px', overflow: 'hidden' }}></div>

      <div style={{ marginTop: '20px' }}>
        <h3>Inventory</h3>
        {Object.keys(inventory).map(id => (
          <div key={id} style={{ 
            display: 'flex', justifyContent: 'space-between', 
            padding: '10px', borderBottom: '1px solid #ddd',
            color: inventory[id].stock < 5 ? 'red' : 'black'
          }}>
            <span><strong>{inventory[id].name}</strong></span>
            <span>Stock: {inventory[id].stock}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px', background: '#f4f4f4', padding: '10px' }}>
        <h4>Recent Scans:</h4>
        {scanHistory.map((code, i) => <div key={i}>{code}</div>)}
      </div>
    </div>
  );
}

export default App;