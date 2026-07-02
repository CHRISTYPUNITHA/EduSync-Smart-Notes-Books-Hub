import React from "react";
import PropTypes from "prop-types";

const Title = ({ children, className, size }) => {
  const sizes = {
    sm: "text-sm md:text-base lg:text-lg",
    md: "text-base md:text-lg lg:text-xl",
    lg: "text-lg md:text-xl lg:text-2xl",
    xl: "text-xl md:text-2xl lg:text-3xl",
  };

  return (
    <h1 className={`font-bold ${sizes[size] || "text-lg"} ${className || ""}`}>
      {children}
    </h1>
  );
};

Title.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  size: PropTypes.oneOf(["sm", "md", "lg", "xl"]),
};

export default Title;
