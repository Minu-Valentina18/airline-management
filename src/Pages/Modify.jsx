import React, { useState } from "react";
import "../index.css";

const Modify = ({ providers, setProviders }) => {

  const [selectedIndex, setSelectedIndex] = useState("");
  const [providerName, setProviderName] = useState("");
  const [providerCode, setProviderCode] = useState("");
  const [providerType, setProviderType] = useState("");

  const providerMap = {
    "INDIGO": "6E-",
    "SPICEJET": "SG-",
    "AIR ASIA": "I5-",
    "GO AIR": "G8-",
    "JET AIRWAYS": "9W-",
    "AIR INDIA": "AI-"
  };

  const handleSelect = (index) => {
    setSelectedIndex(index);

    const selected = providers[index];
    setProviderName(selected.name);
    setProviderCode(selected.code);
    setProviderType(selected.type);
  };

  const handleProvider = (e) => {
    let value = e.target.value;

    if (!/^[A-Za-z ]*$/.test(value)) return;
    if (value.length > 10) return;

    value = value.toUpperCase();

    setProviderName(value);
    setProviderCode(providerMap[value] || "");
  };

  const handleUpdate = () => {
    if (selectedIndex === "") return;

    const updatedProviders = [...providers];

    updatedProviders[selectedIndex] = {
      code: providerCode,
      name: providerName,
      type: providerType
    };

    setProviders(updatedProviders);

    alert("Updated successfully");

    setSelectedIndex("");
    setProviderName("");
    setProviderCode("");
    setProviderType("");
  };

  return (
    <div className="create-container">
      <h1>Modify Flight</h1>

      <select onChange={(e) => handleSelect(e.target.value)}>
        <option value="">Select Flight</option>
        {providers.map((item, index) => (
          <option key={index} value={index}>
            {item.name} ({item.code})
          </option>
        ))}
      </select>

      {selectedIndex !== "" && (
        <>
          <div className="form-row">
            <label>Provider Name :</label>
            <input value={providerName} onChange={handleProvider} />
          </div>

          <div className="form-row">
            <label>Provider Code :</label>
            <input value={providerCode} readOnly />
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

          <button onClick={handleUpdate}>
            Update Flight
          </button>
        </>
      )}
    </div>
  );
};

export default Modify;