import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  // Load saved data when popup opens
  useEffect(() => {
    chrome.storage.local.get(["text", "summary"], (result) => {
      if (result.text) setText(result.text);
      if (result.summary) setSummary(result.summary);
    });
  }, []);

  const handleSummarize = async () => {
    if (!text.trim()) {
      setSummary("⚠️ Please enter some text first.");
      return;
    }
    setLoading(true);
    setSummary("");

    try {
      const res = await axios.post("http://127.0.0.1:5000/summarize", { text });
      setSummary(res.data.summary);

      // Save to Chrome storage
      chrome.storage.local.set({ text, summary: res.data.summary });
    } catch (err) {
      console.error(err);
      setSummary("❌ Error summarizing text. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setText("");
    setSummary("");
    chrome.storage.local.remove(["text", "summary"]);
  };

  return (
    <div style={{ padding: "10px", width: "300px", fontFamily: "Arial, sans-serif" }}>
      <textarea
        placeholder="Paste text or article here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        style={{
          width: "100%",
          padding: "5px",
          border: "1px solid #ccc",
          borderRadius: "4px",
        }}
      />
      <button
        onClick={handleSummarize}
        style={{
          marginTop: "8px",
          width: "100%",
          padding: "6px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        {loading ? "Summarizing..." : "Summarize"}
      </button>
      <button
        onClick={handleClear}
        style={{
          marginTop: "5px",
          width: "100%",
          padding: "6px",
          backgroundColor: "#f44336",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Clear
      </button>
      <div style={{ marginTop: "12px" }}>
        <strong>Summary:</strong>
        <p>{summary}</p>
      </div>
    </div>
  );
}

export default App;
