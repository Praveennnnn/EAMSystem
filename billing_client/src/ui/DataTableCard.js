import React from "react";
import SurfaceCard from "./SurfaceCard";

const DataTableCard = ({ title, subtitle, columns, rows }) => {
  return (
    <SurfaceCard title={title} subtitle={subtitle}>
      <div className="filter-bar">
        <div className="filter-chip filter-chip--active">All</div>
        <div className="filter-chip">Today</div>
        <div className="filter-chip">Needs attention</div>
        <div className="filter-chip">Saved view</div>
      </div>

      <div className="data-table">
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={`${row[0]}-${index}`}>
                {row.map((cell, cellIndex) => (
                  <td key={`${cell}-${cellIndex}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SurfaceCard>
  );
};

export default DataTableCard;
