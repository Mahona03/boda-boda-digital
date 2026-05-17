
export const StatusBadge = ({ status }) => {
  const statusStyles = {
    pending: "bg-amber-300 text-amber-700",
    in_progress: "bg-blue-100 text-inprogress",
    completed: "bg-savanna-100 text-savanna-700",
    online: "bg-savanna-100 text-savanna-700",
    on_trip: "bg-amber-500 text-white",
    offline: "bg-sand-200 text-offline",
  };

  const statusLabels = {
    pending: "Pending",
    in_progress: "In Progress",
    completed: "Completed",
    online: "Online",
    on_trip: "On Trip",
    offline: "Offline",
  };

  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
        statusStyles[status] || "bg-gray-100 text-gray-800"
      }`}
    >
      {statusLabels[status] || status}
    </span>
  );
};
