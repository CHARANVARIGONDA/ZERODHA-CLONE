import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";


const Positions = () => {
  const [positions, setPositions] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:3000/allPositions").then((res) => {
      setPositions(res.data);
    });
  }, []);
  return (
    <>
      <h3 className="title">Positions ({positions.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Product</th>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg.</th>
            <th>LTP</th>
            <th>P&L</th>
            <th>Chg.</th>
          </tr>

          {positions.map((stock, index) => {
            const stockPrice = Number(stock.price || 0);
            const stockAvg = Number(stock.avg || stockPrice || 0);
            const curValue = stockPrice * stock.qty;
            const isProfit = curValue - stockAvg * stock.qty >= 0.0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.product || "CNC"}</td>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stockAvg.toFixed(2)}</td>
                <td>{stockPrice.toFixed(2)}</td>
                <td className={profClass}>
                  {(curValue - stockAvg * stock.qty).toFixed(2)}
                </td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>
      </div>
    </>
  );
};

export default Positions;
