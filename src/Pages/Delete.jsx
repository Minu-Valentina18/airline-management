import React from "react";
import "../index.css";

const Delete = ({ providers, setProviders }) => {

  const handleDelete = (index) => {
    const updated = providers.filter((_, i) => i !== index);
    setProviders(updated);
  };

  return (
    <div className="create-container">
      <h1>Delete Flight</h1>

      {providers.length === 0 ? (
        <p>No flights available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Type</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {providers.map((item, index) => (
              <tr key={index}>
                <td>{item.code}</td>
                <td>{item.name}</td>
                <td>{item.type}</td>
                <td>
                  <button onClick={() => handleDelete(index)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Delete;