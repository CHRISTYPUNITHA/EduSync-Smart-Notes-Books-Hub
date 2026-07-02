import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import customFetch from "../utilits/customFetch";
import { IssueForm, Table, Title } from "../components";
import {
  UploadFile as UploadFileIcon,
  Search as SearchIcon,
  Groups as GroupsIcon,
  FilterList as FilterIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import {
  Chip,
  Typography,
  CircularProgress,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Button,
  Box,
} from "@mui/material";
import { toast } from "react-toastify";
import { Status } from "../utilits/Status";

const Students = () => {
  // Fluid typography values
  const titleSize = "clamp(1.25rem, 2vw + 0.5rem, 1.75rem)";
  const inputTextSize = "clamp(0.875rem, 0.5vw + 0.75rem, 1rem)";
  const buttonTextSize = "clamp(0.875rem, 0.5vw + 0.75rem, 1rem)";

  const [studentlist, setStudentList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedClass, setSelectedClass] = useState("All");
  const [status, setStatus] = useState("All");
  const [issue, setIssue] = useState(null);
  const [ids, setIds] = useState([]);
  const [checkedItems, setCheckedItems] = useState({});
  const [selectAll, setSelectAll] = useState(false);
  const [form, setForm] = useState("multiple");
  const [message, setMessage] = useState("");
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const navigate = useNavigate();

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      const response = await customFetch.get("/admin/students-list");
      const students = response.data.students || [];
      setStudentList(students);
      setFilter(students);
    } catch (error) {
      console.error("Fetching error:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
    Status()
  }, []);
  const handleDelete = async () => {
    try {
      await customFetch.delete("/admin/students/delete", {
        data: { ids },
      });
      toast.success("Students deleted successfully");
      setTimeout(() => {
        window.location.reload();
      },2000);
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      let filteredStudents = [...studentlist];

      if (search.trim()) {
        const searchTerm = search.toLowerCase();
        filteredStudents = filteredStudents.filter(
          (item) =>
            item?.name?.toLowerCase().includes(searchTerm) ||
            item?.rollno?.toLowerCase().includes(searchTerm) ||
            item?.classname?.toLowerCase().includes(searchTerm) ||
            item?.dob?.toLowerCase().includes(searchTerm)
        );
      }

      if (selectedClass !== "All") {
        filteredStudents = filteredStudents.filter(
          (item) => item.classname === selectedClass
        );
      }

      if (status !== "All") {
        filteredStudents = filteredStudents.filter(
          (item) => item.status === status
        );
      }

      setFilter(filteredStudents);
    }, 300);

    return () => clearTimeout(timer);
  }, [search, selectedClass, studentlist, status]);

  const handleUpload = () => navigate("/dashboard/file-upload");
  const handleIssue = () => setIssue("issue");
  const handleCancel = () => {
    setIssue(null);
    setIds([]);
    setCheckedItems({});
    setSelectAll(false);
  };

  const handleIssued = () => {
    if (ids.length > 0) {
      setIssue("form");
    } else {
      setMessage("Please select at least one student");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleFilterOpen = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const classOptions = [
    "All",
    ...new Set(studentlist.map((item) => item.classname).filter(Boolean)),
  ];
  const statusOptions = [
    "All",
    ...new Set(studentlist.map((item) => item.status).filter(Boolean)),
  ];

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="64vh"
      >
        <CircularProgress
          size={60}
          thickness={4}
          sx={{ color: "primary.main" }}
        />
      </Box>
    );
  }

  return (
    <Box sx={{ px: { xs: 2, md: 4 }, py: 4, maxWidth: "1400px", mx: "auto" }}>
      {/* Header Section */}
      <Box
        display="flex"
        flexDirection={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "center" }}
        mb={4}
      >
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Title
            size="xl"
            sx={{
              color: "text.primary",
              fontSize: titleSize,
              fontWeight: 600,
              letterSpacing: "0.5px",
            }}
          >
            Students Management
          </Title>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          whileHover={{ scale: 1.05 }}
          sx={{ mt: { xs: 2, md: 0 } }}
        >
          <Chip
            icon={<GroupsIcon color="white" />}
            label={`Total: ${filter.length}`}
            sx={{
              px: 2,
              py: 3,
              fontSize: "clamp(0.875rem, 1vw + 0.5rem, 1.125rem)",
              fontWeight: "bold",
              color: "white",
              bgcolor: "primary.light",
              "& .MuiChip-icon": {
                fontSize: "clamp(1rem, 1.5vw + 0.5rem, 1.5rem)",
              },
              boxShadow: 1,
              borderRadius: 2,
            }}
          />
        </motion.div>
      </Box>

      {/* Search and Filter Section */}
      <Box
        display="flex"
        flexDirection={{ xs: "column", md: "row" }}
        gap={2}
        mb={4}
        alignItems="center"
      >
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <SearchIcon sx={{ color: "text.secondary", mr: 1 }} />
            ),
            sx: {
              fontSize: inputTextSize,
              borderRadius: 2,
              "& fieldset": {
                borderColor: "divider",
              },
            },
          }}
          sx={{
            maxWidth: { md: "400px" },
            "& .MuiOutlinedInput-root": {
              "&:hover fieldset": {
                borderColor: "primary.main",
              },
              "&.Mui-focused fieldset": {
                borderColor: "primary.main",
                borderWidth: 1,
              },
            },
          }}
        />

        <Box display="flex" gap={2} width={{ xs: "100%", md: "auto" }}>
          <Button
            variant="outlined"
            startIcon={<FilterIcon />}
            onClick={handleFilterOpen}
            sx={{
              fontSize: inputTextSize,
              borderRadius: 2,
              textTransform: "none",
              px: 3,
              borderColor: "divider",
              color: "text.primary",
              "&:hover": {
                borderColor: "primary.main",
                bgcolor: "primary.light",
              },
            }}
          >
            Filters
          </Button>

          <Menu
            anchorEl={filterAnchorEl}
            open={Boolean(filterAnchorEl)}
            onClose={handleFilterClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            PaperProps={{
              sx: {
                mt: 1,
                p: 2,
                minWidth: "250px",
                borderRadius: 2,
                boxShadow: 3,
              },
            }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={1}
            >
              <Typography variant="subtitle1" fontWeight="bold">
                Filters
              </Typography>
              <IconButton onClick={handleFilterClose} size="small">
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>

            <TextField
              select
              fullWidth
              label="Class"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              size="small"
              sx={{ mb: 2 }}
            >
              {classOptions.map((classname, index) => (
                <MenuItem key={index} value={classname}>
                  {classname}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              fullWidth
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              size="small"
            >
              {statusOptions.map((status, index) => (
                <MenuItem key={index} value={status}>
                  {status}
                </MenuItem>
              ))}
            </TextField>
          </Menu>

          <Button
            variant="contained"
            color="primary"
            startIcon={<UploadFileIcon />}
            onClick={handleUpload}
            sx={{
              fontSize: buttonTextSize,
              borderRadius: 2,
              textTransform: "none",
              px: 3,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
                bgcolor: "primary.dark",
              },
            }}
          >
            Import Excel
          </Button>
        </Box>
      </Box>

      {/* Action Buttons */}
      <Box display="flex" gap={2} mb={3} flexWrap="wrap">
        {!issue ? (
          <Button
            variant="contained"
            color="primary"
            onClick={handleIssue}
            sx={{
              fontSize: buttonTextSize,
              borderRadius: 2,
              textTransform: "none",
              px: 3,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
                bgcolor: "primary.dark",
              },
            }}
          >
            Issue to Selected Students
          </Button>
        ) : (
          <>
            <Button
              variant="contained"
              color="primary"
              onClick={handleIssued}
              disabled={ids.length === 0}
              sx={{
                fontSize: buttonTextSize,
                borderRadius: 2,
                textTransform: "none",
                px: 3,
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                  bgcolor: "primary.dark",
                },
                "&.Mui-disabled": {
                  bgcolor: "action.disabledBackground",
                  color: "text.disabled",
                },
              }}
            >
              {ids.length > 0
                ? `Issue to ${ids.length} Students`
                : "Select Students"}
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={handleDelete}
              disabled={ids.length === 0}
              sx={{
                fontSize: buttonTextSize,
                borderRadius: 2,
                textTransform: "none",
                px: 3,
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                  bgcolor: "error.dark",
                },
                "&.Mui-disabled": {
                  bgcolor: "action.disabledBackground",
                  color: "text.disabled",
                },
              }}
            >
              {ids.length > 0 ? `Delete ${ids.length} Students` : "Delete"}
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleCancel}
              sx={{
                fontSize: buttonTextSize,
                borderRadius: 2,
                textTransform: "none",
                px: 3,
                borderColor: "divider",
                color: "text.primary",
                "&:hover": {
                  borderColor: "primary.main",
                  bgcolor: "primary.light",
                },
              }}
            >
              Cancel
            </Button>
          </>
        )}
      </Box>

      {/* Error Message */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {message}
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Issue Form Modal */}
      <AnimatePresence>
        {issue === "form" && (
          <IssueForm
            cancel={handleCancel}
            issue={form}
            ids={ids}
            onSuccess={() => {
              handleCancel();
              fetchStudents();
            }}
          />
        )}
      </AnimatePresence>

      {/* Student Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.3 }}
      >
        <Box
          sx={{
            borderRadius: 2,
            overflow: "hidden",
            boxShadow: 1,
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Table
            data={filter}
            issue={issue}
            stuId={setIds}
            checkedItems={checkedItems}
            setCheckedItems={setCheckedItems}
            selectAll={selectAll}
            setSelectAll={setSelectAll}
            cancel={handleCancel}
          />
        </Box>
      </motion.div>
    </Box>
  );
};

export default Students;
