
import { useEffect, useState } from "react";
import { API_BASE } from "./config";

export default function App() {
  const [prices, setPrices] = useState([]);
  const [signals, setSignals] = useState([]);
  const [analysis, setAnalysis] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const loadAll = async () => {
      setPrices(await fetch(`${API_BASE}/api/prices`).then(r => r.json()));
      setSignals(await fetch(`${API_BASE}/api/signals`).then(r => r.json()));
      setAnalysis(await fetch(`${API_BASE}/api/analysis`).then(r => r.json()));
      setEvents(await fetch(`${API_BASE}/api/calender`).then(r => r.json()));
    };
    loadAll();
    const id = setInterval(loadAll, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: "Arial" }}>
      <h1>Forex Platform</h1>

      <h2>Live Chart (EUR/USD)</h2>
      <iframe
        src="https://s.tradingview.com/widgetembed/?symbol=FX:EURUSD&interval=15&theme=light&style=1"
        width="100%"
        height="500"
        frameBorder="0"
      />

      <h2>Live Prices</h2>
      {prices.map(p => (
        <div key={p.symbol}>{p.symbol}: {p.price}</div>
      ))}

      <h2>Trading Signals</h2>
      {signals.map((s, i) => (
        <div key={i}>
          {s.symbol} – {s.signal || s.bias} ({s.confidence})
        </div>
      ))}

      <h2>Market Analysis</h2>
      {analysis.map((a, i) => (
        <div key={i}>
          <strong>{a.title}</strong>: {a.text}
        </div>
      ))}

      <h2>Economic Calendar</h2>
      {events.length === 0 && <div>No upcoming events</div>}
      {events.map((e, i) => (
        <div key={i}>
          {e.currency} | {e.title} | {e.impact}
        </div>
      ))}
    </div>
  );
}
