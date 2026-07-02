import React, { useState } from "react";
import customFetch from "../utilits/customFetch";
import BookIssue from "./BookIssue";
import NoteIssue from "./NoteIssue";
import { toast } from "react-toastify";
import { Status } from "../utilits/Status";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Tabs,
  Tab,
  Box,
  CircularProgress,
  Divider,
  IconButton,
  Paper,
} from "@mui/material";
import {
  Close as CloseIcon,
  Book as BookIcon,
  Notes as NotesIcon,
  Send as SendIcon,
} from "@mui/icons-material";

const IssueForm = ({ title, cancel, id, ids, issue, onSuccess }) => {
  const [selectedSection, setSelectedSection] = useState("Book");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTabChange = (event, newValue) => {
    setSelectedSection(newValue);
  };

  const handleIssue = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      let response;

      if (issue === "single") {
        const payload =
          selectedSection === "Book"
            ? { bookIssue: data }
            : { noteIssue: data };
        response = await customFetch.post(`/admin/issue/${id}`, payload);
      } else if (issue === "multiple") {
        console.log(ids);
        
        const payload = {
          studentIds: ids,
          ...(selectedSection === "Book"
            ? { bookIssue: data }
            : { noteIssue: data }),
        };        
        response = await customFetch.post(`/admin/multiple/issue`, payload);
      } else {
        throw new Error("Invalid issue type");
      }

      toast.success(response?.data?.message);
      Status();
      onSuccess?.();
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.msg || "Something went wrong!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={true}
      onClose={() => cancel(false)}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "visible",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          py: 2,
          px: 3,
          backgroundColor: "primary.main",
          color: "common.white",
        }}
      >
        <Box display="flex" alignItems="center">
          {selectedSection === "Book" ? (
            <BookIcon sx={{ mr: 1 }} />
          ) : (
            <NotesIcon sx={{ mr: 1 }} />
          )}
          <span>Issue {selectedSection}</span>
        </Box>
        <IconButton
          edge="end"
          color="inherit"
          onClick={() => cancel(false)}
          aria-label="close"
          sx={{
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.1)",
            },
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Paper elevation={0} sx={{ mx: 2, mt: -1, borderRadius: "0 0 8px 8px" }}>
        <Tabs
          value={selectedSection}
          onChange={handleTabChange}
          variant="fullWidth"
          sx={{
            "& .MuiTabs-indicator": {
              height: 3,
              backgroundColor: "primary.main",
            },
          }}
        >
          <Tab
            value="Book"
            label="Book"
            icon={<BookIcon />}
            iconPosition="start"
            sx={{
              minHeight: 48,
              "&.Mui-selected": {
                color: "primary.main",
              },
            }}
          />
          <Tab
            value="Note"
            label="Note"
            icon={<NotesIcon />}
            iconPosition="start"
            sx={{
              minHeight: 48,
              "&.Mui-selected": {
                color: "primary.main",
              },
            }}
          />
        </Tabs>
      </Paper>

      <DialogContent sx={{ py: 3 }}>
        <form onSubmit={handleIssue} id="issue-form">
          {selectedSection === "Book" ? (
            <BookIssue id={id} />
          ) : (
            <NoteIssue id={id} />
          )}
        </form>
      </DialogContent>

      <Divider sx={{ my: 1 }} />

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button
          onClick={() => cancel(false)}
          variant="outlined"
          color="secondary"
          sx={{
            borderRadius: 2,
            px: 3,
            textTransform: "none",
          }}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          form="issue-form"
          variant="contained"
          color="primary"
          disabled={isSubmitting}
          startIcon={
            isSubmitting ? <CircularProgress size={20} /> : <SendIcon />
          }
          sx={{
            borderRadius: 2,
            px: 3,
            textTransform: "none",
            minWidth: 120,
          }}
        >
          {isSubmitting ? "Processing..." : "Submit"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default IssueForm;
