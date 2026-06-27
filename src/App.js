import React, { useState } from 'react';
import Tesseract from 'tesseract.js';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e) => {
    setImage(URL.createObjectURL(e.target.files[0]));
    setText('');
  };

  const extractText = () => {
    setLoading(true);
    Tesseract.recognize(image, 'eng+hin')
   .then(({ data: { text } }) => {
        setText(text);
        setLoading(false);
      });
  };

  return (
    <div className="App">
      <h1>Bill Scanner</h1>
      <input type="file" onChange={handleImageUpload} accept="image/*" />
      <br /><br />
      {image && <img src={image} alt="bill" width="300" />}
      <br /><br />
      <button onClick={extractText} disabled={!image || loading}>
        {loading? 'Scanning...' : 'Scan Bill'}
      </button>
      {text && <pre style={{textAlign: 'left', marginTop: '20px'}}>{text}</pre>}
    </div>
  );
}

export default App;