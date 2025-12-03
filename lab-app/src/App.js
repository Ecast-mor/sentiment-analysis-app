import { useState } from 'react';
import './App.css';
import AI from './AI';

function visualForScore(score, label) {
  if (label === "POSITIVE") {
    if (score > 0.85) return "👍👍👍";
    if (score > 0.7) return "👍👍";
    if (score > 0.55) return "👍";
    return "😐";
  } else if (label === "NEGATIVE") {
    if (score > 0.85) return "👎👎👎";
    if (score > 0.7) return "👎👎";
    if (score > 0.55) return "👎";
    return "😐";
  }
  return "😐";
}

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()){
      alert("Please enter some text");
      return;
    }
    const analysisResult = await AI(text);
    setResult(analysisResult[0])
  };

  const handleClear = () => {
    setText('');
    setResult(null);
  };

  return (
    <>
      <p>Sentiment Analysis</p>
      <textarea 
        rows="10" 
        cols="50" 
        placeholder="Enter text here..." 
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ display: "block" }}
      ></textarea>
      <button onClick={handleAnalyze}>ANALYZE SENTIMENT</button>
      <button onClick={handleClear}>CLEAR</button>
      
      {result && (
        <div>
          <p><strong>Score:</strong> {(result.score.toFixed(4))}%</p>
          <p style={{fontsize: "50px"}}>{visualForScore(result.score, result.label)}</p>
        </div>
      )}
    </>
  );
}

export default App;
