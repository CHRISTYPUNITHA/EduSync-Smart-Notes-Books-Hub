import React, { createContext, useEffect, useState } from "react";
import customFetch from "../utilits/customFetch";

export const StocksContextData = createContext();

const StocksContext = ({ children }) => {
  const [book, setBook] = useState([]);
  const [note, setNote] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterData, setFilterData] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const fetchStocks = async () => {
    try {
      setLoading(true);
      const response = await customFetch.get("admin/stocks/summary");
      setBook(response?.data?.bookStock || []);
      setNote(response?.data?.noteStock || []);
      setFilterData(response?.data?.bookStock || []);
      setSearchHistory(response?.data?.history || []);
    } catch (error) {
      console.error("Stock fetch error:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchStocks();
  }, []);
  return (
    <StocksContextData.Provider
      value={{
        book,
        note,
        searchHistory,
        filterData,
        loading,
        setLoading,
        setFilterData,
        setSearchHistory,
      }}
    >
      {children}
    </StocksContextData.Provider>
  );
};

export default StocksContext;
