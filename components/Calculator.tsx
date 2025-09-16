"use client";
import { useState, useEffect } from "react";
import axios from "axios";

interface Calculation {
  id: number;
  expression: string;
  result: string;
  created_at: string;
}

export default function Calculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");
  const [history, setHistory] = useState<Calculation[]>([]);

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

  const handleButtonClick = async (value: string) => {
    if (value === "=") {
      try {
        const evalResult = eval(expression);
        const evalResultStr = evalResult.toString();
        setResult(evalResultStr);

        // DBに保存
        await axios.post(`${API_BASE}/api/calculations`, {
          expression,
          result: evalResultStr,
        });

        fetchHistory();
      } catch {
        setResult("エラー");
      }
    } else if (value === "AC") {
      setExpression("");
      setResult("0");
    } else if (value === "+/-") {
      if (result !== "0") {
        const newResult = result.startsWith("-") ? result.slice(1) : "-" + result;
        setResult(newResult);
      }
    } else if (value === "%") {
      if (result !== "0") {
        const percentage = Number.parseFloat(result) / 100;
        setResult(percentage.toString());
      }
    } else {
      setExpression((prev) => prev + value);
    }
  };

  const fetchHistory = async () => {
    const res = await axios.get(`${API_BASE}/api/calculations`);
    setHistory(res.data);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

   return (
    <div className="flex items-center justify-center min-h-screen p-6 bg-gray-100">
      <div className="flex items-start calc-container">
        {/* Calculator */}
        <div className="overflow-hidden bg-white shadow-2xl calc-responsive rounded-3xl">
          {/* Display Area */}
          <div
            className="calc-responsive-display"
            style={{ background: "linear-gradient(to right, #ec4899, #f97316)" }}
          >
            <div style={{ textAlign: "right" }}>
              <div className="calc-responsive-display-main">{result}</div>
              {expression && <div className="calc-responsive-display-expression">{expression}</div>}
            </div>
          </div>

          {/* Button Area */}
          <div className="calc-responsive-buttons">
            {/* Top row - Function buttons */}
            <div className="calc-responsive-button-grid calc-responsive-button-grid-4">
              <button onClick={() => handleButtonClick("AC")} className="calc-responsive-button calc-btn-function">
                AC
              </button>
              <button onClick={() => handleButtonClick("+/-")} className="calc-responsive-button calc-btn-function">
                +/-
              </button>
              <button onClick={() => handleButtonClick("%")} className="calc-responsive-button calc-btn-function">
                %
              </button>
              <button onClick={() => handleButtonClick("/")} className="calc-responsive-button calc-btn-operator">
                ÷
              </button>
            </div>

            {/* Number rows */}
            <div className="calc-responsive-button-grid calc-responsive-button-grid-4">
              <button onClick={() => handleButtonClick("7")} className="calc-responsive-button calc-btn-number">
                7
              </button>
              <button onClick={() => handleButtonClick("8")} className="calc-responsive-button calc-btn-number">
                8
              </button>
              <button onClick={() => handleButtonClick("9")} className="calc-responsive-button calc-btn-number">
                9
              </button>
              <button onClick={() => handleButtonClick("*")} className="calc-responsive-button calc-btn-operator">
                ×
              </button>
            </div>

            <div className="calc-responsive-button-grid calc-responsive-button-grid-4">
              <button onClick={() => handleButtonClick("4")} className="calc-responsive-button calc-btn-number">
                4
              </button>
              <button onClick={() => handleButtonClick("5")} className="calc-responsive-button calc-btn-number">
                5
              </button>
              <button onClick={() => handleButtonClick("6")} className="calc-responsive-button calc-btn-number">
                6
              </button>
              <button onClick={() => handleButtonClick("-")} className="calc-responsive-button calc-btn-operator">
                −
              </button>
            </div>

            <div className="calc-responsive-button-grid calc-responsive-button-grid-4">
              <button onClick={() => handleButtonClick("1")} className="calc-responsive-button calc-btn-number">
                1
              </button>
              <button onClick={() => handleButtonClick("2")} className="calc-responsive-button calc-btn-number">
                2
              </button>
              <button onClick={() => handleButtonClick("3")} className="calc-responsive-button calc-btn-number">
                3
              </button>
              <button onClick={() => handleButtonClick("+")} className="calc-responsive-button calc-btn-operator">
                +
              </button>
            </div>

            {/* Bottom row with wide 0 button */}
            <div className="calc-responsive-button-grid calc-responsive-button-grid-bottom">
              <button onClick={() => handleButtonClick("0")} className="calc-responsive-button calc-btn-number">
                0
              </button>
              <button onClick={() => handleButtonClick(".")} className="calc-responsive-button calc-btn-number">
                ,
              </button>
              <button onClick={() => handleButtonClick("=")} className="calc-responsive-button calc-btn-equals">
                =
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-2xl calc-responsive-history rounded-3xl">
          <h2 className="calc-responsive-history-title">計算履歴</h2>

          <div className="calc-responsive-history-content">
            {history.length === 0 ? (
              <div className="calc-responsive-history-empty">
                <div className="calc-responsive-history-empty-icon">📊</div>
                <p className="calc-responsive-history-empty-text">履歴はありません</p>
              </div>
            ) : (
              <div>
                {history.map((calc) => (
                  <div key={calc.id} className="calc-responsive-history-item">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="calc-responsive-history-expression">{calc.expression}</span>
                      <span className="calc-responsive-history-result">= {calc.result}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}