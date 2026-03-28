import { useState, DragEvent, ChangeEvent } from "react";
import Dashboard from "./pages/Dashboard";
import Intake from "./pages/Intake";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"dashboard" | "intake">("dashboard");
  const [isUploaded, setIsUploaded] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [listings, setListings] = useState([
    { id: 1, address: "New Property Address", status: "Waiting", city: "Austin, TX", price: "$0" },
  ]);

  const handleDrag = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setIsUploaded(true);
      setListings((prev) => prev.map((l, i) => (i === 0 ? { ...l, status: "Ready" } : l)));
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setIsUploaded(true);
      setListings((prev) => prev.map((l, i) => (i === 0 ? { ...l, status: "Ready" } : l)));
    }
  };

  const handleDashboardDrop = (e: DragEvent) => {
    handleDrop(e);
    setCurrentPage("intake");
  };

  const handleDashboardFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleChange(e);
    setCurrentPage("intake");
  };

  const addListing = () => {
    const newId = listings.length + 1;
    setListings((prev) => [...prev, { id: newId, address: `Property ${newId}`, status: "Pending", city: "TBD", price: "$0" }]);
    setIsUploaded(false);
  };

  const finalizeListing = () => {
    setListings((prev) => {
      const idx = prev.findIndex((l) => l.status === "Ready");
      if (idx === -1) return prev;
      const next = [...prev];
      next[idx] = { ...next[idx], status: "Completed" };
      if (idx + 1 < next.length && next[idx + 1].status === "Pending") {
        next[idx + 1] = { ...next[idx + 1], status: "Waiting" };
      }
      return next;
    });
    setIsUploaded(false);
  };

  if (currentPage === "dashboard") {
    return (
      <Dashboard
        dragActive={dragActive}
        onNavigateIntake={() => setCurrentPage("intake")}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDashboardDrop}
        onFileChange={handleDashboardFileChange}
      />
    );
  }

  return (
    <Intake
      listings={listings}
      isUploaded={isUploaded}
      dragActive={dragActive}
      onNavigateDashboard={() => setCurrentPage("dashboard")}
      onAddListing={addListing}
      onClearAll={() => {
        setIsUploaded(false);
        setListings([{ id: 1, address: "New Property Address", status: "Waiting", city: "Austin, TX", price: "$0" }]);
      }}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      onFileChange={handleChange}
      onCloseExtraction={() => setIsUploaded(false)}
      onFinalize={finalizeListing}
    />
  );
}
