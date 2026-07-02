import React, { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Checkbox,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Paper,
  useMediaQuery,
  useTheme,
  Typography,
  Chip,
  Tooltip,
  IconButton,
  Box,
  Stack,
} from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import {
  Info as InfoIcon,
  FilterList as FilterIcon,
  ArrowDownward as ArrowDownwardIcon,
  ArrowUpward as ArrowUpwardIcon,
  Search as SearchIcon,
  Check as CheckIcon,
} from "@mui/icons-material";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

const Table = ({
  data,
  issue,
  stuId,
  checkedItems,
  setCheckedItems,
  selectAll,
  setSelectAll,
}) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(15);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("name");
  const [columnFilters, setColumnFilters] = useState({});
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Memoized data processing
  const filteredAndSortedData = useMemo(() => {
    let filteredData = [...data];

    // Apply column filters
    Object.entries(columnFilters).forEach(([key, value]) => {
      if (value) {
        filteredData = filteredData.filter((item) =>
          String(item[key]).toLowerCase().includes(value.toLowerCase())
        );
      }
    });

    // Apply sorting
    return stableSort(filteredData, getComparator(order, orderBy));
  }, [data, order, orderBy, columnFilters]);

  const visibleRows = useMemo(() => {
    return filteredAndSortedData.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    );
  }, [filteredAndSortedData, page, rowsPerPage]);

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleSelectAll = useCallback(
    (event) => {
      const isChecked = event.target.checked;
      setSelectAll(isChecked);
      if (isChecked) {
        const newCheckedItems = {};
        filteredAndSortedData.forEach((item) => {
          newCheckedItems[item._id] = true;
        });
        setCheckedItems(newCheckedItems);
        stuId(Object.keys(newCheckedItems));
      } else {
        setCheckedItems({});
        stuId([]);
      }
    },
    [filteredAndSortedData, setCheckedItems, setSelectAll, stuId]
  );

  const handleCheckboxChange = useCallback(
    (event, id) => {
      const newCheckedItems = {
        ...checkedItems,
        [id]: event.target.checked,
      };
      setCheckedItems(newCheckedItems);
      stuId(Object.keys(newCheckedItems).filter((id) => newCheckedItems[id]));
    },
    [checkedItems, setCheckedItems, stuId]
  );

  const handleDetails = useCallback(
    (item) => navigate(`/dashboard/students/${item._id}`),
    [navigate]
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleColumnFilter = (columnId, value) => {
    setColumnFilters((prev) => ({
      ...prev,
      [columnId]: value,
    }));
    setPage(0);
  };

  const clearColumnFilter = (columnId) => {
    const newFilters = { ...columnFilters };
    delete newFilters[columnId];
    setColumnFilters(newFilters);
  };

  const headers = [
    { id: "sno", label: "S.No", sortable: false, filterable: false },
    { id: "rollno", label: "Reg.No", sortable: true, filterable: true },
    { id: "name", label: "Name", sortable: true, filterable: true },
    { id: "classname", label: "Class", sortable: true, filterable: true },
    { id: "dob", label: "DOB", sortable: true, filterable: false },
    { id: "email", label: "Email", sortable: true, filterable: true },
    { id: "fees", label: "Fees", sortable: true, filterable: false },
    { id: "status", label: "Status", sortable: true, filterable: true },
  ];

  const getStatusChip = (status) => {
    const statusMap = {
      Issued: { color: "warning", icon: <ArrowUpwardIcon fontSize="small" /> },
      Overdue: { color: "error", icon: <InfoIcon fontSize="small" /> },
      Paid: { color: "success", icon: <CheckIcon fontSize="small" /> },
    };

    const statusConfig = statusMap[status] || statusMap["Paid"];

    return (
      <Chip
        label={status}
        size="small"
        color={statusConfig.color}
        icon={statusConfig.icon}
        sx={{
          fontWeight: 600,
          minWidth: 80,
          "& .MuiChip-icon": {
            color: "inherit",
          },
        }}
      />
    );
  };

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        mb: 2,
        overflow: "hidden",
        borderRadius: "12px",
        border: `1px solid ${theme.palette.divider}`,
      }}
    >
      <TableContainer
        sx={{
          maxHeight: "calc(100vh - 210px)",
          "&::-webkit-scrollbar": {
            width: "8px",
            height: "8px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: theme.palette.action.disabled,
            borderRadius: "4px",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: theme.palette.grey[100],
          },
        }}
      >
        <MuiTable
          stickyHeader
          aria-labelledby="studentTable"
          sx={{
            minWidth: isMobile ? "800px" : "100%",
          }}
        >
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: theme.palette.grey[50],
                "& th": {
                  py: 2,
                  borderBottom: `1px solid ${theme.palette.divider}`,
                },
              }}
            >
              {issue === "issue" && (
                <TableCell
                  padding="checkbox"
                  sx={{
                    backgroundColor: "inherit",
                    position: "sticky",
                    left: 0,
                    zIndex: 3,
                  }}
                >
                  <Checkbox
                    color="primary"
                    indeterminate={
                      Object.keys(checkedItems).length > 0 &&
                      Object.keys(checkedItems).length <
                        filteredAndSortedData.length
                    }
                    checked={selectAll}
                    onChange={handleSelectAll}
                    inputProps={{
                      "aria-label": "select all students",
                    }}
                  />
                </TableCell>
              )}
              {headers.map((header) => (
                <TableCell
                  key={header.id}
                  align="left"
                  sortDirection={orderBy === header.id ? order : false}
                  sx={{
                    backgroundColor: "inherit",
                    fontWeight: 600,
                    color: theme.palette.text.secondary,
                  }}
                >
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {header.sortable ? (
                      <TableSortLabel
                        active={orderBy === header.id}
                        direction={orderBy === header.id ? order : "asc"}
                        onClick={() => handleRequestSort(header.id)}
                        IconComponent={
                          order === "asc" ? ArrowUpwardIcon : ArrowDownwardIcon
                        }
                        sx={{
                          "& .MuiTableSortLabel-icon": {
                            color: "inherit !important",
                            opacity: orderBy === header.id ? 1 : 0.5,
                          },
                        }}
                      >
                        {header.label}
                        {orderBy === header.id ? (
                          <span style={visuallyHidden}>
                            {order === "desc"
                              ? "sorted descending"
                              : "sorted ascending"}
                          </span>
                        ) : null}
                      </TableSortLabel>
                    ) : (
                      <Typography variant="subtitle2">
                        {header.label}
                      </Typography>
                    )}
                    {header.filterable && (
                      <Tooltip title="Filter column">
                        <IconButton
                          size="small"
                          onClick={(e) => {
                            e.stopPropagation();
                            const value = prompt(`Filter by ${header.label}:`);
                            if (value !== null) {
                              handleColumnFilter(header.id, value);
                            }
                          }}
                          sx={{
                            p: 0.5,
                            opacity: columnFilters[header.id] ? 1 : 0.5,
                            color: columnFilters[header.id]
                              ? theme.palette.primary.main
                              : "inherit",
                          }}
                        >
                          <FilterIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}
                  </Stack>
                  {columnFilters[header.id] && (
                    <Box mt={0.5}>
                      <Chip
                        label={`Filter: ${columnFilters[header.id]}`}
                        size="small"
                        onDelete={() => clearColumnFilter(header.id)}
                        sx={{
                          maxWidth: "100%",
                          "& .MuiChip-label": {
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          },
                        }}
                      />
                    </Box>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.length > 0 ? (
              visibleRows.map((row, index) => {
                const isItemSelected = checkedItems[row._id] || false;
                const labelId = `enhanced-table-checkbox-${index}`;

                return (
                  <TableRow
                    hover
                    role="checkbox"
                    tabIndex={-1}
                    key={row._id}
                    selected={isItemSelected}
                    onClick={() => handleDetails(row)}
                    sx={{
                      cursor: "pointer",
                      "&:last-child td, &:last-child th": { border: 0 },
                      "&:hover": {
                        backgroundColor: theme.palette.action.hover,
                      },
                    }}
                  >
                    {issue === "issue" && (
                      <TableCell
                        padding="checkbox"
                        onClick={(e) => e.stopPropagation()}
                        sx={{
                          position: "sticky",
                          left: 0,
                          zIndex: 2,
                          backgroundColor: isItemSelected
                            ? theme.palette.action.selected
                            : theme.palette.background.paper,
                        }}
                      >
                        <Checkbox
                          color="primary"
                          checked={isItemSelected}
                          onChange={(event) =>
                            handleCheckboxChange(event, row._id)
                          }
                          inputProps={{
                            "aria-labelledby": labelId,
                          }}
                        />
                      </TableCell>
                    )}
                    <TableCell component="th" id={labelId} scope="row">
                      <Typography variant="body2">
                        {page * rowsPerPage + index + 1}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={500}>
                        {row?.rollno}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={500}>
                        {row?.name}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={row?.classname}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{row?.dob}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{row?.email}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={500}>
                        ₹{row?.fees.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>{getStatusChip(row?.status)}</TableCell>
                    {issue === "issue" && (
                      <TableCell onClick={(e)=>e.stopPropagation(e)}>
                        <Tooltip title="Delete">
                          <IconButton
                            onClick={() => handleDelete(row?._id)}
                            color="error"
                          >
                            <DeleteForeverIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    )}
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={headers.length + (issue === "issue" ? 1 : 0)}
                  sx={{ textAlign: "center", py: 6 }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <SearchIcon
                      sx={{ fontSize: 48, color: "text.disabled", mb: 2 }}
                    />
                    <Typography variant="h6" color="text.secondary">
                      No matching results found
                    </Typography>
                    {Object.keys(columnFilters).length > 0 && (
                      <Button
                        variant="text"
                        size="small"
                        onClick={() => setColumnFilters({})}
                        sx={{ mt: 2 }}
                      >
                        Clear all filters
                      </Button>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </MuiTable>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 15, 25, 50]}
        component="div"
        count={filteredAndSortedData.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{
          borderTop: `1px solid ${theme.palette.divider}`,
          "& .MuiTablePagination-toolbar": {
            minHeight: "60px",
          },
        }}
      />
    </Paper>
  );
};

// Helper functions for sorting
function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

function getComparator(order, orderBy) {
  return order === "desc"
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

function stableSort(array, comparator) {
  const stabilizedThis = array.map((el, index) => [el, index]);
  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) {
      return order;
    }
    return a[1] - b[1];
  });
  return stabilizedThis.map((el) => el[0]);
}

export default Table;
