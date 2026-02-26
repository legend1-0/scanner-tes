import { useEffect} from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

const BarcodeScanner = ({ onResult }) => {
//   const scannerRef = useRef(null);

  useEffect(() => {
    // 1. Configure the scanner
    const scanner = new Html5QrcodeScanner("reader", {
      fps: 10,                 // Frames per second
      qrbox: { width: 250, height: 150 }, // Box for barcode shape
      rememberLastUsedCamera: true,
      supportedScanTypes: [0]  // 0 = Camera only
    });

    // 2. Success Callback
    const onSuccess = (decodedText) => {
      // Play a quick beep sound
      const audio = new Audio('/beep.mp3'); 
      audio.play();
      
      onResult(decodedText); // Send barcode to parent (Firebase logic)
    };

    // 3. Error Callback (Ignore common "no scan" errors)
    const onError = (err) => {
      console.warn(err); 
    };

    scanner.render(onSuccess, onError);

    // 4. Cleanup on unmount
    return () => {
      scanner.clear().catch(error => console.error("Scanner cleanup failed", error));
    };
  }, []);

  return (
    <div className="scanner-container">
      <div id="reader" style={{ width: '100%' }}></div>
      <p style={{ textAlign: 'center', marginTop: '10px' }}>
        Point camera at the barcode
      </p>
    </div>
  );
};

export default BarcodeScanner;