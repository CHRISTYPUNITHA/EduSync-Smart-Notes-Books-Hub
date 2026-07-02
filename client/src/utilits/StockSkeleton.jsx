// src/components/StockSkeleton.js
import React from "react";
import { DesignSystem as DS, keyframes } from "./DesignSystem";

const skeletonShimmer = keyframes.skeletonShimmer;

const StockSkeleton = ({ rows = 5, columns = 5 }) => {
  return (
    <div style={{ padding: DS.spacing.md }}>
      <style>{skeletonShimmer}</style>
      <div
        style={{
          display: "flex",
          marginBottom: DS.spacing.md,
          background: `linear-gradient(90deg, ${DS.colors.surface} 25%, ${DS.colors.border} 50%, ${DS.colors.surface} 75%)`,
          backgroundSize: "200% 100%",
          animation: "1.5s ease-in-out infinite skeletonShimmer",
          borderRadius: DS.radii.md,
          height: "40px",
        }}
      />
      {[...Array(rows)].map((_, rowIndex) => (
        <div
          key={rowIndex}
          style={{
            display: "flex",
            padding: `${DS.spacing.sm} 0`,
          }}
        >
          {[...Array(columns)].map((_, colIndex) => (
            <div
              key={colIndex}
              style={{
                flex: 1,
                height: "20px",
                backgroundColor: DS.colors.surface,
                margin: `0 ${DS.spacing.sm}`,
                borderRadius: DS.radii.sm,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default StockSkeleton;
