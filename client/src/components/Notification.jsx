import React, { useContext, useEffect, useState } from "react";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import { Stack, Alert, Badge, IconButton } from "@mui/material";
import { StocksContextData } from "../context/StocksContext";
import CloseIcon from "@mui/icons-material/Close";

const Notification = () => {
  const { book, note } = useContext(StocksContextData);
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const lowStockItems = [
      ...book.filter((item) => item?.totalStock < 10),
      ...note.filter((item) => item?.totalStock < 10),
    ];
    setNotifications(lowStockItems);
  }, [book, note]);

  const toggleNotification = () => {
    setIsOpen(!isOpen);
  };

  const removeNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item?._id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <div className="relative">
      {/* Notification Bell with Badge */}
      <IconButton
        onClick={toggleNotification}
        aria-label="Notifications"
        aria-expanded={isOpen}
        className="text-purple-600 hover:text-purple-800 transition-colors"
        size="medium"
      >
        <Badge
          badgeContent={notifications.length}
          color="error"
          overlap="circular"
          max={9}
        >
          <NotificationsActiveIcon
            sx={{
              fontSize: { xs: "24px", sm: "28px" },
              cursor: "pointer",
            }}
          />
        </Badge>
      </IconButton>

      {/* Notification Panel */}
      {isOpen && (
        <div
          className="absolute mt-3 right-10 sm:right-8 md:right-4 w-[90vw] sm:w-80 bg-white shadow-xl rounded-lg z-50 border border-gray-200"
          role="dialog"
          aria-labelledby="notification-heading"
        >
          <div className="p-3 border-b border-gray-200 flex justify-between items-center bg-gray-50 rounded-t-lg">
            <h2
              id="notification-heading"
              className="font-semibold text-lg text-gray-800"
            >
              Notifications
            </h2>
            <div className="flex items-center space-x-2">
              {notifications.length > 0 && (
                <button
                  onClick={clearAllNotifications}
                  className="text-xs text-blue-600 hover:text-blue-800"
                >
                  Clear All
                </button>
              )}
              <IconButton
                onClick={toggleNotification}
                size="small"
                aria-label="Close notifications"
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </div>
          </div>

          <div className="max-h-[60vh] overflow-y-auto">
            {notifications.length > 0 ? (
              <Stack spacing={1} className="p-2">
                {notifications.map((item) => (
                  <Alert
                    key={item?._id}
                    severity='warning'
                    className='mb-2'
                    onClose={() => removeNotification(item?._id)}
                  >
                    <div className="text-sm">
                      {item?.title
                        ? item?.title
                        : item?.noteType
                        ? item?.noteType
                        : "Item"}{" "}
                      stock is low ({item?.totalStocks ?? item?.totalStock})
                    </div>
                  </Alert>
                ))}
              </Stack>
            ) : (
              <div className="p-4 text-center text-gray-500">
                No low stock notifications
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Notification;
