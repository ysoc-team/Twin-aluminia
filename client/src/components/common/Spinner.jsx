import React from "react";

export const Spinner = ({ size = "md" }) => {
  const px = size === "sm" ? 16 : size === "lg" ? 28 : 20;
  const style = {
    width: px,
    height: px,
    border: `${Math.max(2, Math.floor(px / 8))}px solid rgba(0,0,0,0.15)`,
    borderTopColor: "#2B4EFF",
    borderRadius: "50%",
    animation: "spinner-rotate 0.8s linear infinite",
  };

  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <span style={style} aria-hidden="true" />
      <style>{`@keyframes spinner-rotate {from {transform: rotate(0)} to {transform: rotate(360deg)}}`}</style>
      <span className="sr-only">Loading</span>
    </span>
  );
};

export default Spinner;
