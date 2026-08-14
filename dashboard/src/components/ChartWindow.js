import React, { useState, useEffect, useRef, useContext } from "react";
import GeneralContext from "./GeneralContext";
import "./ChartWindow.css";

// Helper function to turn stock name into a TradingView symbol (e.g. "INFY" -> "NSE:INFY")
const getTradingViewSymbol = (stockName) => {
  if (!stockName) return "NSE:INFY";
  const name = stockName.toUpperCase();

  // If it's a forex symbol
  if (name.includes("USD") || name.includes("EUR")) {
    return "FX:EURUSD";
  }

  // Default to NSE exchange
  return `NSE:${name}`;
};

const ChartWindow = ({ uid }) => {
  const { closeChartWindow } = useContext(GeneralContext);
  const containerRef = useRef(null);
  const [currentSymbol, setCurrentSymbol] = useState(getTradingViewSymbol(uid));

  useEffect(() => {
    // Clear container if it had any previous chart
    if (containerRef.current) {
      containerRef.current.innerHTML = "";
    }

    // Load TradingView script dynamically
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = () => {
      if (window.TradingView && containerRef.current) {
        new window.TradingView.widget({
          autosize: true,
          symbol: currentSymbol,
          interval: "D",
          timezone: "Asia/Kolkata",
          theme: "light",
          style: "1", // 1 = Candlestick chart
          locale: "en",
          toolbar_bg: "#f1f3f6",
          enable_publishing: false,
          allow_symbol_change: true,
          container_id: containerRef.current.id,
        });
      }
    };

    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [currentSymbol]);

  return (
    <div className="chart-modal-overlay">
      <div className="chart-modal-content">
        {/* Header */}
        <div className="chart-header">
          <div className="chart-title">
            <h3>📈 {uid || "Live Chart"}</h3>
            <span className="symbol-badge">{currentSymbol}</span>
          </div>

          <div className="chart-actions">
            {/* Market switcher dropdown */}
            <select
              value={currentSymbol}
              onChange={(e) => setCurrentSymbol(e.target.value)}
              className="market-select"
            >
              <option value={`NSE:${uid || "INFY"}`}>NSE ({uid || "INFY"})</option>
              <option value="NSE:NIFTY">NIFTY 50</option>
              <option value="NSE:BANKNIFTY">BANK NIFTY</option>
              <option value="FX:EURUSD">Forex (EUR/USD)</option>
              <option value="BINANCE:BTCUSDT">Crypto (BTC/USDT)</option>
            </select>

            <button className="close-btn" onClick={closeChartWindow}>
              ✕
            </button>
          </div>
        </div>

        {/* Chart Canvas */}
        <div className="chart-container-wrapper">
          <div
            id="tradingview_chart_container"
            ref={containerRef}
            className="tradingview-widget-container"
          />
        </div>
      </div>
    </div>
  );
};

export default ChartWindow;