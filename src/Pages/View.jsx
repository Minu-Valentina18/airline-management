import React, { useState } from "react";
import "../index.css";

const View = ({ providers }) => {

  const [filterType, setFilterType] = useState("");

  const filteredData =
    filterType === ""
      ? providers
      : providers.filter((item) => item.type === filterType);

  return (
    <div className="create-container">

      <h3 style={{ marginBottom: "20px" }}>
        Filter by Provider Type
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">All</option>
          <option value="Domestic">Domestic</option>
          <option value="International">International</option>
        </select>
      </h3>

      <h2>Flight List</h2>

      {filteredData.length === 0 ? (
        <p>No flights found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Provider Code</th>
              <th>Provider Name</th>
              <th>Provider Type</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((item, index) => (
              <tr key={item.code + index}>
                <td>{item.code}</td>
                <td>{item.name}</td>
                <td>{item.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default View;