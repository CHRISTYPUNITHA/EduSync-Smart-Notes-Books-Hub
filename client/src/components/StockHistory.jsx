import React, { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Pagination,
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  Chip,
  Tooltip,
  Button,
  Dialog,
  DialogContent,
} from "@mui/material";
import Loading from "../Loading/LoadingSrc";
import Bill from "../Bill/Bill";
import PrintIcon from "@mui/icons-material/Print";
const StockHistory = ({ data, loading }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isFormVisible, setIsFormVisible] = useState(null);
  const itemsPerPage = 15;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  console.log(data);

  // Pagination Logic
  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(data.length / itemsPerPage)),
    [data.length]
  );

  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  }, [data, currentPage]);

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
  };

  const formatISBN = (isbn) => {
    if (!isbn) return "N/A";

    const str = isbn.toString();
    if (str.length === 13) {
      return `${str.slice(0, 3)}-${str.slice(3, 4)}-${str.slice(
        4,
        7
      )}-${str.slice(7, 12)}-${str.slice(12)}`;
    } else if (str.length === 10) {
      return `${str.slice(0, 1)}-${str.slice(1, 4)}-${str.slice(
        4,
        9
      )}-${str.slice(9)}`;
    }
    return str;
  };

  const getTransactionColor = (type) => {
    switch (type) {
      case "Purchased":
        return { bgcolor: "success.light", color: "success.dark" };
      case "Issued":
        return { bgcolor: "error.light", color: "error.dark" };
      default:
        return { bgcolor: "warning.light", color: "warning.dark" };
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const calculateTotalCost = (item) => {
    if (item.price) return item.totalCost;
    if (item.transactionType === "Purchased") {
      return item.quantity * (item.itemDetails?.price );
    }
    return "-";
  };
  const handleBill = () => {
    setIsFormVisible("bill");
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="200px"
      >
        <Loading />
      </Box>
    );
  }

  return (
    <Box sx={{ p: isMobile ? 1 : 3 }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h6" component="h2" gutterBottom>
          Stock Transaction History
        </Typography>
        <Box>
          <Tooltip title="download">
            <Button
              variant="contained"
              color="primary"
              startIcon={<PrintIcon />}
              onClick={handleBill}
              sx={{ mr: 1 }}
            >
              {!isMobile && "PDF"}
            </Button>
          </Tooltip>
        </Box>
      </Box>
      <TableContainer component={Paper} sx={{ mb: 3 }}>
        <Table sx={{ minWidth: 650 }} aria-label="stock history table">
          <TableHead sx={{ bgcolor: "primary.main" }}>
            <TableRow>
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                #
              </TableCell>
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                Date
              </TableCell>
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                ISBN
              </TableCell>
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                Item
              </TableCell>
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                Transaction
              </TableCell>
              <TableCell
                sx={{ color: "common.white", fontWeight: "bold" }}
                align="right"
              >
                Qty
              </TableCell>
              <TableCell
                sx={{ color: "common.white", fontWeight: "bold" }}
                align="right"
              >
                Price
              </TableCell>
              <TableCell
                sx={{ color: "common.white", fontWeight: "bold" }}
                align="right"
              >
                Total
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {currentItems.length > 0 ? (
              currentItems.map((item, index) => (
                <TableRow
                  key={index}
                  hover
                  sx={{ "&:nth-of-type(odd)": { bgcolor: "action.hover" } }}
                >
                  <TableCell>
                    {(currentPage - 1) * itemsPerPage + index + 1}
                  </TableCell>
                  <TableCell>{formatDate(item?.date ? item?.date : item?.updatedAt)}</TableCell>
                  <TableCell>
                    {formatISBN(item?.isbn ? item?.isbn : item?.itemDetails?.isbn)}
                  </TableCell>
                  <TableCell>
                    {item?.title ? item?.title : item?.itemDetails?.title ? item?.itemDetails?.title : item?.itemDetails?.noteType}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={item?.transactionType}
                      sx={getTransactionColor(item?.transactionType)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right">{item?.quantity}</TableCell>
                  <TableCell align="right">
                    {item?.price
                      ? `₹ ${item?.price}`
                      : item?.itemDetails?.price
                      ? `₹ ${item?.itemDetails?.price}`
                      : "N/A"}
                  </TableCell>
                  <TableCell align="right">
                    {typeof calculateTotalCost(item) === "number"
                      ? `₹ ${calculateTotalCost(item)}`
                      : calculateTotalCost(item)}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No transactions available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mt={3}
      >
        <Typography variant="body2" color="text.secondary">
          Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
          {Math.min(currentPage * itemsPerPage, data.length)} of {data.length}{" "}
          entries
        </Typography>
        <Pagination
          count={totalPages}
          page={currentPage}
          onChange={handlePageChange}
          color="primary"
          size={isMobile ? "small" : "medium"}
          showFirstButton
          showLastButton
        />
      </Box>
      {/* Bill Modal */}
      <Dialog
        open={isFormVisible === "bill"}
        onClose={() => setIsFormVisible(null)}
        maxWidth="lg"
        fullWidth
      >
        <DialogContent>
          <Bill cancel={() => setIsFormVisible(null)} billData={data} />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default StockHistory;
