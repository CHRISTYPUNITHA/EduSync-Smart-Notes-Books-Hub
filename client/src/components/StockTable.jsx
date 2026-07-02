import React, { useState, useRef, useMemo, useCallback } from "react";
import EditIcon from "@mui/icons-material/Edit";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import PrintIcon from "@mui/icons-material/Print";
import StockUpdate from "./StockUpdate";
import customFetch from "../utilits/customFetch";
import Bill from "../Bill/Bill";
import Loading from "../Loading/LoadingSrc";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Dialog,
  DialogContent,
  Pagination,
  Button,
  Box,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

const StockTable = ({ data, title, loading }) => {
  const [editRow, setEditRow] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(null);
  const tableRef = useRef();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Pagination Logic
  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(data.length / itemsPerPage)),
    [data.length]
  );

  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  }, [data, currentPage]);
  console.log(data);

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
  };

  const handleEdit = (id) => {
    setIsFormVisible("edit");
    setEditRow(id);
  };

  const handleDelete = async (itemId) => {
    try {
      const data = { itemType: title, id: itemId };
      await customFetch.delete("/admin/stocks/delete", { data });
      window.location.reload();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleBill = () => {
    setIsFormVisible("bill");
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
    return str; // Return raw ISBN if format doesn't match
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
      {/* Header and Actions */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h6" component="h2">
          {title} Stock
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

      {/* Table */}
      <TableContainer component={Paper} ref={tableRef} sx={{ mb: 3 }}>
        <Table sx={{ minWidth: 650 }} aria-label="stock table">
          <TableHead sx={{ bgcolor: "primary.main" }}>
            <TableRow>
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                S.no
              </TableCell>
              {title === "Book" && (
                <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                  ISBN
                </TableCell>
              )}
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                {title}
              </TableCell>
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                Price
              </TableCell>
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                Available
              </TableCell>
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                Issued
              </TableCell>
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                Update
              </TableCell>
              <TableCell sx={{ color: "common.white", fontWeight: "bold" }}>
                Delete
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {currentItems.length > 0 ? (
              currentItems.map((item, index) => (
                <TableRow
                  key={item?._id || index}
                  hover
                  sx={{ "&:nth-of-type(odd)": { bgcolor: "action.hover" } }}
                >
                  <TableCell>
                    {(currentPage - 1) * itemsPerPage + index + 1}
                  </TableCell>
                  {title === "Book" && (
                    <TableCell>{formatISBN(item?.isbn)}</TableCell>
                  )}
                  <TableCell>
                    {item?.title || item?.noteType || "N/A"}
                  </TableCell>
                  <TableCell>
                    {item?.price
                      ? `₹ ${item.price}`
                      : "N/A"}
                  </TableCell>
                  <TableCell>{item?.totalStock || item?.stock || 0}</TableCell>
                  <TableCell>{item?.issuedStocks || 0}</TableCell>
                  <TableCell>
                    <Tooltip title="Edit">
                      <IconButton
                        onClick={() => handleEdit(item?.title)}
                        color="primary"
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                  <TableCell>
                    <Tooltip title="Delete">
                      <IconButton
                        onClick={() => handleDelete(item?._id)}
                        color="error"
                      >
                        <DeleteForeverIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={title === "Book" ? 8 : 7} align="center">
                  No data available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box display="flex" justifyContent="center" mt={3}>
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

      {/* Update Form Modal */}
      <Dialog
        open={isFormVisible === "edit"}
        onClose={() => setIsFormVisible(null)}
        maxWidth="sm"
        fullWidth
      >
        <StockUpdate
          cancel={() => setIsFormVisible(null)}
          data={editRow}
          type={title}
        />
      </Dialog>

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

export default StockTable;
