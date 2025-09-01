import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState(null);

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);

    // Only allow CSV or text files
    if (
      selectedFile.type === "text/csv" ||
      selectedFile.type === "text/plain"
    ) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target.result;
        // Convert text into rows and columns (split by comma)
        const rows = text
          .trim()
          .split("\n")
          .map((row) => row.split(","));
        setData(rows);
      };
      reader.readAsText(selectedFile);
    } else {
      alert("Only CSV or text files are supported!");
      setFile(null);
      setData(null);
    }
  };

  return (
    <div style={{ padding: "50px", fontFamily: "Arial" }}>
      <h1>File Upload & Grid Display</h1>

      <input type="file" onChange={handleFileChange} />
      <br /><br />

      {file && <p>Selected File: {file.name}</p>}

      {data && (
        <table
          border="1"
          cellPadding="5"
          style={{ borderCollapse: "collapse", marginTop: "20px" }}
        >
          <tbody>
            {data.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
