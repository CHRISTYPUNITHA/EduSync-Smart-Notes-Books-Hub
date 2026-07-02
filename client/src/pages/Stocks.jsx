import React, {
  useEffect,
  useState,
  useMemo,
  useCallback,
  useContext,
} from "react";
import customFetch from "../utilits/customFetch";
import { StockHistory, StockTable } from "../components";
import SearchIcon from "@mui/icons-material/Search";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import StockSkeleton from "../utilits/StockSkeleton";
import debounce from "lodash.debounce";
import { DesignSystem as DS, keyframes } from "../utilits/DesignSystem";
import { TextField, MenuItem, Stack, Alert } from "@mui/material";
import { StocksContextData } from "../context/StocksContext";

const Stocks = () => {
  const {
    book,
    note,
    loading,
    setLoading,
    searchHistory,
    filterData,
    setFilterData,
  } = useContext(StocksContextData);
  const [selectedSection, setSelectedSection] = useState("Book");
  const [searchQuery, setSearchQuery] = useState("");
  const [timePeriod, setTimePeriod] = useState("All");
  const [activeFilters, setActiveFilters] = useState({
    category: "All",
    status: "All",
    dateRange: null,
  });

  const fadeIn = keyframes.fadeIn;

  const { totalBooks, totalNotes, totalStock } = useMemo(() => {
    const bookTotal = book.reduce(
      (acc, item) => acc + (item?.totalStock || 0),
      0
    );
    const noteTotal = note.reduce(
      (acc, item) => acc + (item?.totalStock || 0),
      0
    );
    return {
      totalBooks: bookTotal,
      totalNotes: noteTotal,
      totalStock: bookTotal + noteTotal,
    };
  }, [book, note]);

  const transactionHistory = useMemo(() => {
    return searchHistory.map((entry) => {
      const item = [...book, ...note].find((i) => i._id === entry.itemId) || {};
      const transactionAmount = entry.quantity * (item.price || 0);

      return {
        date: entry?.updatedAt?.split("T")[0] || "Unknown",
        title: item?.title || "Unknown",
        price: item?.price || "N/A",
        isbn: item?.isbn || "N/A",
        quantity: entry?.quantity,
        transactionType: entry?.transactionType,
        totalCost: transactionAmount,
        statusColor:
          entry.transactionType === "Purchased"
            ? "bg-green-50 text-green-800"
            : entry.transactionType === "Sold"
            ? "bg-red-100 text-red-800"
            : "bg-blue-100 text-blue-800",
      };
    });
  }, [searchHistory, book, note]);

  const applyFilters = useMemo(
    () =>
      debounce(() => {
        if (timePeriod !== "All") {
          fetchFilteredStock();
        } else {
          let filteredData =
            selectedSection === "Book"
              ? book
              : selectedSection === "Note"
              ? note
              : transactionHistory;

          if (searchQuery) {
            const lowerSearch = searchQuery.toLowerCase();
            filteredData = filteredData.filter(
              (item) =>
                item?.title?.toLowerCase().includes(lowerSearch) ||
                item?.isbn?.toLowerCase().includes(lowerSearch)
            );
          }

          if (activeFilters.status !== "All") {
            filteredData = filteredData.filter(
              (item) => item?.transactionType === activeFilters.status
            );
          }

          if (activeFilters.dateRange) {
            filteredData = filteredData.filter((item) => {
              const itemDate = new Date(item.date);
              return (
                itemDate >= activeFilters.dateRange.start &&
                itemDate <= activeFilters.dateRange.end
              );
            });
          }

          setFilterData(filteredData);
        }
      }, 300),
    [
      timePeriod,
      searchQuery,
      selectedSection,
      book,
      note,
      transactionHistory,
      activeFilters,
    ]
  );

  const fetchFilteredStock = useCallback(async () => {
    try {
      setLoading(true);
      const response = await customFetch.get(
        `/admin/stocks?period=${timePeriod}&item=${selectedSection}`
      );
      let stockData = response?.data?.history || [];

      if (searchQuery) {
        const lowerSearch = searchQuery.toLowerCase();
        stockData = stockData.filter(
          (item) =>
            item?.title?.toLowerCase().includes(lowerSearch) ||
            item?.itemId?.title?.toLowerCase().includes(lowerSearch)
        );
      }

      if (activeFilters.status !== "All") {
        stockData = stockData.filter(
          (item) => item?.transactionType === activeFilters.status
        );
      }

      if (activeFilters.dateRange) {
        stockData = stockData.filter((item) => {
          const itemDate = new Date(item.date);
          return (
            itemDate >= activeFilters.dateRange.start &&
            itemDate <= activeFilters.dateRange.end
          );
        });
      }

      setFilterData(stockData);
    } catch (error) {
      console.error("Filtered stock error:", error);
    } finally {
      setLoading(false);
    }
  }, [timePeriod, selectedSection, searchQuery, activeFilters]);

  useEffect(() => {
    applyFilters();
    return () => applyFilters.cancel();
  }, [applyFilters]);

  const handleSectionChange = useCallback((section) => {
    setSelectedSection(section);
    setSearchQuery("");
    setTimePeriod("All");
    setActiveFilters({
      category: "All",
      status: "All",
      dateRange: null,
    });
  }, []);

  const handleFilterChange = useCallback((name, value) => {
    setActiveFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  if (loading && !filterData.length) {
    return <StockSkeleton rows={8} columns={6} />;
  }

  return (
    <div className="px-8 py-12 max-w-[1440px] mx-auto md:px-6 sm:px-4 sm:py-6">
      {/* Header Section */}
      <header className="mb-12 relative sm:mb-8">
        <h1 className="text-blue-800 text-4xl font-bold mb-8 text-center sm:text-2xl sm:mb-6">
          Stock Management Dashboard
        </h1>

        {/* Navigation Tabs */}
        <nav className="flex justify-center gap-2 mb-8 sm:flex-wrap">
          {["Book", "Note", "History"].map((section) => (
            <button
              key={section}
              className={`px-4 py-2 rounded-lg shadow-sm transition-all min-w-[100px] font-medium
                ${
                  selectedSection === section
                    ? "bg-blue-500 text-white hover:bg-blue-600"
                    : "bg-gray-50 text-pretty hover:bg-gray-100"
                }`}
              onClick={() => handleSectionChange(section)}
              aria-current={selectedSection === section ? "page" : undefined}
              aria-controls={`${section.toLowerCase()}-panel`}
              id={`${section.toLowerCase()}-tab`}
              role="tab"
            >
              {section}
            </button>
          ))}
        </nav>
      </header>

      {/* Summary Cards */}
      <div
        className={`grid gap-4 mb-10 sm:grid-cols-[repeat(auto-fit,minmax(240px,1fr))] cursor-pointer`}
      >
        <SummaryCard
          icon={<MenuBookIcon />}
          title="Total Books"
          value={totalBooks}
          color={DS.colors.primary.main}
          bgColor="bg-blue-50"
        />
        <SummaryCard
          icon={<MenuBookIcon />}
          title="Total Notes"
          value={totalNotes}
          color="#c40fff"
          bgColor="bg-purple-50"
        />
        <SummaryCard
          icon={<MenuBookIcon />}
          title="Combined Stock"
          value={totalStock}
          color="#27fb20"
          bgColor="bg-green-50"
        />
        <SummaryCard
          icon={<MenuBookIcon />}
          title="Transactions"
          value={transactionHistory.length}
          color="#d1c200"
          bgColor="bg-yellow-50"
        />
      </div>

      {/* Search and Filter Controls */}
      <div className="grid gap-4 mb-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        {/* Search Input */}
        <div className="relative">
          <input
            type="search"
            className="w-[100%] pl-10 pr-4 py-2 h-10 rounded-lg border border-gray-300 shadow-sm 
                      focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none
                      transition-all sm:w-full"
            placeholder={`Search ${selectedSection} by name or ISBN...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label={`Search ${selectedSection}`}
          />
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>

        {/* Time Period Filter */}
        <TextField
          select
          fullWidth
          label="Time Period"
          value={timePeriod}
          onChange={(event) => setTimePeriod(event.target.value)}
          size="small"
        >
          <MenuItem value="All">All Time</MenuItem>
          <MenuItem value="weekly">This Week</MenuItem>
          <MenuItem value="monthly">This Month</MenuItem>
          <MenuItem value="yearly">This Year</MenuItem>
        </TextField>

        {/* Status Filter (only for history) */}
        {selectedSection === "History" && (
          <TextField
            select
            fullWidth
            label="Status"
            value={activeFilters.status}
            onChange={(event) =>
              handleFilterChange("status", event.target.value)
            }
            size="small"
          >
            <MenuItem value="All">All Status</MenuItem>
            {[
              ...new Set(
                transactionHistory
                  .map((item) => item.transactionType)
                  .filter(Boolean)
              ),
            ].map((statusOption, index) => (
              <MenuItem key={index} value={statusOption}>
                {statusOption}
              </MenuItem>
            ))}
          </TextField>
        )}
      </div>

      {selectedSection === "History" && (
        <div className="mb-12">
          <DateRangePicker
            value={activeFilters.dateRange}
            onChange={(range) => handleFilterChange("dateRange", range)}
          />
        </div>
      )}

      {/* Data Display Section */}
      <section
        className="mt-12"
        style={{ animation: `${fadeIn} 300ms forwards` }}
      >
        {(selectedSection === "Book" || selectedSection === "Note") && (
          <StockTable
            loading={loading}
            data={filterData}
            title={selectedSection}
          />
        )}
        {selectedSection === "History" && (
          <StockHistory data={filterData} loading={loading} />
        )}
      </section>
    </div>
  );
};

const SummaryCard = ({ icon, title, value, color, bgColor }) => {
  return (
    <div
      className={`hover:shadow-[${DS.shadows.xl}] hover:-translate-y-0.5 ${bgColor}`}
      style={{
        padding: DS.spacing.md,
        borderRadius: DS.radii.lg,
        boxShadow: DS.shadows.md,
        transition: DS.transitions.medium,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: DS.spacing.sm,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "32px",
            height: "32px",
            borderRadius: DS.radii.full,
            backgroundColor: `${color}20`,
            marginRight: DS.spacing.sm,
            color: color,
          }}
        >
          {React.cloneElement(icon, {
            style: {
              fontSize: DS.sizes.icon.small,
            },
          })}
        </div>
        <div
          style={{
            fontSize: DS.typography.body,
            color: DS.colors.text.secondary,
          }}
        >
          {title}
        </div>
      </div>
      <div
        style={{
          fontSize: DS.typography.display,
          fontWeight: 600,
          color: DS.colors.text.primary,
          textAlign: "right",
        }}
      >
        {value.toLocaleString()}
      </div>
    </div>
  );
};

const DateRangePicker = ({ value, onChange }) => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleApply = () => {
    if (startDate && endDate) {
      onChange({
        start: new Date(startDate),
        end: new Date(endDate),
      });
    }
  };

  const handleClear = () => {
    setStartDate("");
    setEndDate("");
    onChange(null);
  };

  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-end">
      <div className="flex-1">
        <label className="block text-gray-600 text-sm mb-1">Date Range</label>
        <div className="flex gap-2">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="flex-1 px-3 py-2 h-10 rounded-lg border border-gray-300"
          />
          <span className="flex items-center text-gray-600">to</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="flex-1 px-3 py-2 h-10 rounded-lg border border-gray-300"
          />
        </div>
      </div>
      <div className="flex gap-2 md:mb-1">
        <button
          onClick={handleApply}
          className="px-4 py-1 bg-blue-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          Apply
        </button>
        <button
          onClick={handleClear}
          className="px-4 py-1 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default React.memo(Stocks);
