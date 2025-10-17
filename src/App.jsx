import React, { useState, useEffect } from "react";

function App() {
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [amount, setAmount] = useState(1);
  const [convertedAmount, setConvertedAmount] = useState(0);

  // Fetch exchange rates
  useEffect(() => {
    fetch("https://api.exchangerate.host/latest")
      .then(res => res.json())
      .then(data => {
        setCurrencies(Object.keys(data.rates));
        setConvertedAmount(data.rates[toCurrency] * amount);
      });
  }, []);

  // Convert when currency or amount changes
  useEffect(() => {
    if (!fromCurrency || !toCurrency) return;
    fetch(`https://api.exchangerate.host/convert?from=${fromCurrency}&to=${toCurrency}&amount=${amount}`)
      .then(res => res.json())
      .then(data => setConvertedAmount(data.result));
  }, [fromCurrency, toCurrency, amount]);

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Currency Converter</h1>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
        {currencies.map(cur => <option key={cur} value={cur}>{cur}</option>)}
      </select>
      <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
        {currencies.map(cur => <option key={cur} value={cur}>{cur}</option>)}
      </select>
      <h2>{amount} {fromCurrency} = {convertedAmount.toFixed(2)} {toCurrency}</h2>
    </div>
  );
}

export default App;
