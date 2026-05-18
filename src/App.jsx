import { useState, useEffect } from "react";

export default function App() {
  const [cash, setCash] = useState(500);
  const [sales, setSales] = useState([]);
  const [product, setProduct] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("negocio-data");
    if (saved) {
      const data = JSON.parse(saved);
      setCash(data.cash || 500);
      setSales(data.sales || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "negocio-data",
      JSON.stringify({ cash, sales })
    );
  }, [cash, sales]);

  const addSale = () => {
    if (!product || !amount) return;

    const value = Number(amount);

    const newSale = {
      id: Date.now(),
      product,
      amount: value
    };

    setSales([newSale, ...sales]);
    setCash(cash + value);

    setProduct("");
    setAmount("");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f1117",
      color: "white",
      fontFamily: "Arial",
      padding: 20
    }}>
      <h1 style={{
        fontSize: 32,
        marginBottom: 10
      }}>
        Escuela Negocio
      </h1>

      <div style={{
        background: "#181c25",
        padding: 20,
        borderRadius: 16,
        marginBottom: 20
      }}>
        <div style={{ fontSize: 14, opacity: 0.7 }}>
          Dinero en caja
        </div>

        <div style={{
          fontSize: 42,
          fontWeight: "bold",
          color: "#a855f7"
        }}>
          ${cash}
        </div>
      </div>

      <div style={{
        background: "#181c25",
        padding: 20,
        borderRadius: 16,
        marginBottom: 20
      }}>
        <h2>Registrar venta</h2>

        <input
          placeholder="Producto"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Monto"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={addSale}
          style={buttonStyle}
        >
          Registrar venta
        </button>
      </div>

      <div style={{
        background: "#181c25",
        padding: 20,
        borderRadius: 16
      }}>
        <h2>Ventas</h2>

        {sales.length === 0 && (
          <div>No hay ventas aún</div>
        )}

        {sales.map((sale) => (
          <div
            key={sale.id}
            style={{
              padding: 12,
              background: "#111318",
              borderRadius: 12,
              marginBottom: 10
            }}
          >
            <div>{sale.product}</div>

            <div style={{
              color: "#22c55e",
              fontWeight: "bold"
            }}>
              ${sale.amount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: 12,
  marginTop: 10,
  borderRadius: 10,
  border: "1px solid #333",
  background: "#111318",
  color: "white",
  boxSizing: "border-box"
};

const buttonStyle = {
  marginTop: 12,
  width: "100%",
  padding: 14,
  borderRadius: 10,
  border: "none",
  background: "#7c3aed",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer"
};
