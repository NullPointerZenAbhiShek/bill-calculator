import "./styles.css";
import { useState } from "react";
// import { BillCalculator } from "./components/BillCalculator";
export default function App() {
  return (
    <div className="App">
      <BillClacultor />
    </div>
  );
}

function BillClacultor() {
  const [bill, setBill] = useState(0);
  const [percentage1, setPersentage1] = useState(0);
  const [percentage2, setPersentage2] = useState(0);
  const tip = bill * ((percentage1 + percentage2) / 2 / 100);
  function handleReset() {
    setBill(null);
    setPersentage1(0);
    setPersentage2(0);
  }
  return (
    <div>
      <Bill bill={bill} onHandelBill={setBill} />
      <Tip persentage={percentage1} onSetPersentage={setPersentage1}>
        <span>How much You like the food and service :: </span>
      </Tip>
      <Tip persentage={percentage2} onSetPersentage={setPersentage2}>
        <span>How much your friend like the food and service :: </span>
      </Tip>
      <Output bill={bill} tip={tip} />
      <Reset handleReset={handleReset} />
    </div>
  );
}

function Bill({ bill, onHandelBill }) {
  return (
    <div>
      <span>How much is the bill</span>
      <input
        type="text"
        placeholder="Bill"
        value={bill}
        onChange={(e) => onHandelBill(Number(e.target.value))}
      />
    </div>
  );
}

function Tip({ children, persentage, onSetPersentage }) {
  return (
    <div>
      {children}
      <select
        value={persentage}
        onChange={(e) => onSetPersentage(Number(e.target.value))}
      >
        <option value="0">Dissatisfied (0%)</option>
        <option value="5">It was okay (5%)</option>
        <option value="10">It was good (10%)</option>
        <option value="20">Absolutely amazing! (20%)</option>
      </select>
    </div>
  );
}

function Output({ bill, tip }) {
  return (
    <div>
      <h1>Your bill is ${bill} </h1>
      {tip > 0 && <h2>Your bill after tip ${bill + tip}</h2>}
    </div>
  );
}

function Reset({ handleReset }) {
  return (
    <div>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
