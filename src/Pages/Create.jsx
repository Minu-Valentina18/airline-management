import React, { useState } from "react";
import "../index.css";

const Create = ({ providers = [], setProviders }) => {

  const [providerName, setProviderName] = useState("");
  const [providerCode, setProviderCode] = useState("");
  const [providerType, setProviderType] = useState("");
  const [error, setError] = useState("");

  const providerMap = {
    "INDIGO": "6E-",
    "SPICEJET": "SG-",
    "AIR ASIA": "I5-",
    "GO AIR": "G8-",
    "JET AIRWAYS": "9W-",
    "AIR INDIA": "AI-"
  };

  const handleProvider = (e) => {
    let value = e.target.value;

    // allow typing but validate
    if (!/^[A-Za-z ]*$/.test(value)) {
      setError("Only alphabets allowed");
    } else if (value.length > 10) {
      setError("Max 10 characters allowed");
    } else {
      setError("");
    }

    value = value.toUpperCase();

    setProviderName(value);
    setProviderCode(providerMap[value] || "");
  };

  const handleSubmit = () => {
    if (!providerName || !providerType || error) return;

    const newProvider = {
      code: providerCode,
      name: providerName,
      type: providerType
    };

    setProviders([...providers, newProvider]);

    setProviderName("");
    setProviderCode("");
    setProviderType("");
    setError("");
  };

  return (
    <div className="create-container">
      <h1>Create Flight</h1>

      <div className="form-row">
        <label>Provider Name :</label>
        <div>
          <input
            type="text"
            value={providerName}
            onChange={handleProvider}
            placeholder="Enter Provider Name"
          />
          {error && <p className="error-text">{error}</p>}
        </div>
      </div>

      <div className="form-row">
        <label>Provider Code :</label>
        <input
          className="Provider-code"
          type="text"
          value={providerCode}
          readOnly
        />
      </div>

      <div className="form-row">
        <label>Provider Type :</label>
        <select
          value={providerType}
          onChange={(e) => setProviderType(e.target.value)}
        >
          <option value="">Select</option>
          <option value="Domestic">Domestic</option>
          <option value="International">International</option>
        </select>
      </div>

      <button
        className="submit-btn"
        onClick={handleSubmit}
        disabled={!providerName || !providerCode || !providerType || error}
      >
        Insert Flight
      </button>

      {providers.length > 0 && (
        <>
          <h2 style={{ marginTop: "30px" }}>Preview</h2>

          <table>
            <thead>
              <tr>
                <th>Provider Code</th>
                <th>Provider Name</th>
                <th>Provider Type</th>
              </tr>
            </thead>

            <tbody>
              {providers.map((item, index) => (
                <tr key={item.code + index}>
                  <td>{item.code}</td>
                  <td>{item.name}</td>
                  <td>{item.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default Create;
