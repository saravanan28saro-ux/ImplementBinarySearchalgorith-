import { useState } from "react";

export default function BinarySearchApp() {
  const [array, setArray] = useState([1, 3, 5, 7, 9, 11, 13]);
  const [target, setTarget] = useState(7);
  const [steps, setSteps] = useState([]);
  const [result, setResult] = useState(null);

  const binarySearch = () => {
    let left = 0;
    let right = array.length - 1;
    let tempSteps = [];

    while (left <= right) {
      let mid = Math.floor((left + right) / 2);

      tempSteps.push({ left, right, mid, value: array[mid] });

      if (array[mid] === target) {
        setSteps(tempSteps);
        setResult(mid);
        return;
      } else if (array[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    setSteps(tempSteps);
    setResult(-1);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Binary Search Visualizer</h1>

      <div style={styles.card}>
        <input
          type="text"
          placeholder="Enter sorted array (comma separated)"
          style={styles.input}
          onChange={(e) =>
            setArray(e.target.value.split(",").map(Number))
          }
        />

        <input
          type="number"
          placeholder="Target value"
          style={styles.input}
          onChange={(e) => setTarget(Number(e.target.value))}
        />

        <button onClick={binarySearch} style={styles.button}>
          Run Binary Search
        </button>
      </div>

      <div style={styles.section}>
        <h2 style={styles.subtitle}>Steps</h2>
        {steps.map((step, index) => (
          <div key={index} style={styles.stepCard}>
            <p>Step {index + 1}</p>
            <p>Left: {step.left}</p>
            <p>Right: {step.right}</p>
            <p>Mid: {step.mid}</p>
            <p>Value: {step.value}</p>
          </div>
        ))}
      </div>

      <div style={styles.section}>
        <h2 style={styles.subtitle}>Result</h2>
        {result !== null && (
          <p style={styles.result}>
            {result === -1
              ? "Element not found"
              : `Element found at index ${result}`}
          </p>
        )}
      </div>

      <div style={styles.section}>
        <h2 style={styles.subtitle}>Complexity Analysis</h2>
        <ul>
          <li>Best Case: O(1)</li>
          <li>Average Case: O(log n)</li>
          <li>Worst Case: O(log n)</li>
        </ul>
        <p style={{ marginTop: "10px" }}>
          Binary Search repeatedly divides the array into halves, making it very efficient for large datasets.
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "#fff",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "20px",
  },
  card: {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "12px",
    maxWidth: "500px",
    margin: "0 auto 20px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#3b82f6",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
  section: {
    marginTop: "20px",
  },
  subtitle: {
    fontSize: "22px",
    marginBottom: "10px",
  },
  stepCard: {
    background: "#334155",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  result: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#22c55e",
  },
};