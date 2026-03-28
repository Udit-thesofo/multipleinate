import { DragEvent, ChangeEvent, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft, ArrowRight, Plus, CloudUpload, Clock, RotateCcw, X,
  FileText, ShieldCheck, Landmark, Map, StickyNote, Image as ImageIcon, List,
} from "lucide-react";
import { DocType } from "../components/DocType";
import { PropertyExtractionCard } from "../components/PropertyExtractionCard";

interface Listing {
  id: number;
  address: string;
  status: string;
  city: string;
  price: string;
}

interface Props {
  listings: Listing[];
  isUploaded: boolean;
  dragActive: boolean;
  onNavigateDashboard: () => void;
  onAddListing: () => void;
  onClearAll: () => void;
  onDragEnter: (e: DragEvent) => void;
  onDragLeave: (e: DragEvent) => void;
  onDragOver: (e: DragEvent) => void;
  onDrop: (e: DragEvent) => void;
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onCloseExtraction: () => void;
  onFinalize: () => void;
}

export default function Intake({
  listings, isUploaded, dragActive,
  onNavigateDashboard, onAddListing, onClearAll,
  onDragEnter, onDragLeave, onDragOver, onDrop,
  onFileChange, onCloseExtraction, onFinalize,
}: Props) {
  const onButtonClick = () => {
    const input = document.getElementById("file-upload") as HTMLInputElement;
    if (input) input.click();
  };

  const photos = [
    { bg: "bg-zinc-100", label: "Front" },
    { bg: "bg-zinc-200", label: "Living" },
    { bg: "bg-zinc-100", label: "Kitchen" },
    { bg: "bg-zinc-200", label: "Master" },
    { bg: "bg-zinc-100", label: "Bath" },
    { bg: "bg-zinc-200", label: "Backyard" },
    { bg: "bg-zinc-100", label: "Garage" },
    { bg: "bg-zinc-200", label: "Aerial" },
    { bg: "bg-zinc-100", label: "Street" },
  ];

  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [dropFocus, setDropFocus] = useState(false);
  const [showMobileQueue, setShowMobileQueue] = useState(false);

  const handleAddListing = () => {
    onAddListing();
    setDropFocus(true);
    setTimeout(() => setDropFocus(false), 1200);
  };

  // Shared listing queue content
  const listingQueueContent = (
    <>
      <div className="p-4 py-3 border-b border-zinc-100 flex items-center justify-between">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Listing Queue</span>
        <span className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-wider">0 of {listings.length} Ready</span>
      </div>
      <div className="flex-1 p-4 pb-4 space-y-4 overflow-y-auto no-scrollbar">
        <button onClick={handleAddListing} className="w-full py-4 border-2 border-dashed border-zinc-200 rounded-xl text-zinc-400 text-[11px] font-bold uppercase tracking-widest hover:border-zinc-300 hover:text-zinc-500 transition-all flex items-center justify-center gap-2">
          <Plus className="w-3 h-3" />
          Add Another Listing
        </button>
        {listings.map((listing, index) => {
          const isActive = (index === 0 && listing.status !== "Completed") || (index > 0 && listings[index - 1].status === "Completed" && listing.status !== "Completed");
          return (
            <div key={listing.id} className={`bg-white p-5 rounded-xl border-2 shadow-sm relative cursor-pointer transition-all hover:shadow-md ${isActive ? "border-[#5A5A40]/20" : "border-zinc-100"}`}>
              {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#5A5A40] rounded-l-xl" />}
              <div className="flex justify-between items-start mb-2">
                <div className="flex flex-col">
                  {isActive && <span className="text-[8px] font-black text-[#5A5A40] uppercase tracking-[0.2em] mb-1">Active Intake</span>}
                  <h3 className="text-lg font-semibold leading-tight">{listing.address}</h3>
                </div>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${listing.status === "Waiting" ? "bg-zinc-100 text-zinc-500" : listing.status === "Ready" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : listing.status === "Completed" ? "bg-blue-50 text-blue-600 border border-blue-100" : "bg-amber-50 text-amber-600 border border-amber-100"}`}>
                  {listing.status}
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 mb-4">{listing.city} — bed / — bath · {listing.price}</p>
              <div className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">
                {listing.status === "Waiting" ? "No Documents Uploaded" : listing.status === "Ready" ? "Processing Documents..." : listing.status === "Completed" ? "Intake Finalized" : "Queued for Intake"}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );

  // Shared extraction panel content
  const extractionContent = (
    <>
      <div className="p-4 py-3 border-b border-zinc-100 flex items-center justify-between bg-[#F9F8F6]/50">
        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Live Extraction</span>
        <button onClick={onCloseExtraction} className="text-zinc-300 hover:text-zinc-900 transition-colors p-1 hover:bg-zinc-100 rounded-lg">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="flex-1 p-4 space-y-6 overflow-y-auto no-scrollbar">
        <PropertyExtractionCard address="1284 Barton Hills Dr" city="Austin, TX" status="Extracting Data" progress={72} active />
        <PropertyExtractionCard address="902 Maple Avenue" city="Dallas, TX" status="Ready for Review" progress={100} />
        <PropertyExtractionCard address="4402 West 6th St" city="Austin, TX" status="Processing Photos" progress={45} active />
        <PropertyExtractionCard address="210 Oak Lane" city="Houston, TX" status="Error - Retry" progress={88} error />
        <div className="pt-6 border-t border-zinc-50">
          <div className="flex items-center justify-between mb-3">
            <div className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">Uploaded Photos</div>
            <button onClick={() => setShowPhotoModal(true)} className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest hover:text-zinc-700 transition-colors flex items-center gap-1">
              <ImageIcon className="w-3 h-3" />
              View All
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1.5 mb-2">
            {photos.map(({ bg, label }) => (
              <div key={label} className={`relative aspect-square rounded-lg ${bg} overflow-hidden flex items-center justify-center group`}>
                <ImageIcon className="w-4 h-4 text-zinc-300 group-hover:scale-110 transition-transform" />
                <span className="absolute bottom-0 left-0 right-0 text-center text-[8px] font-bold text-zinc-400 uppercase tracking-wider bg-white/70 py-0.5">{label}</span>
                <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
            ))}
          </div>
          <p className="text-[9px] text-zinc-300 uppercase tracking-widest font-bold">9 of 9 photos processed</p>
        </div>
        <div className="pt-6 border-t border-zinc-50">
          <div className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest mb-4">Extraction Log</div>
          <div className="font-mono text-[10px] space-y-2.5 text-zinc-400 bg-zinc-50/50 p-4 rounded-xl border border-zinc-100">
            <div className="flex gap-2"><span className="text-zinc-300">[10:18:44]</span> <span className="text-blue-400">FETCH</span> Reading listing_agreement_barton.pdf</div>
            <div className="flex gap-2"><span className="text-zinc-300">[10:18:47]</span> <span className="text-emerald-400">EXTRACT</span> Property Type → Single Family Residential</div>
            <div className="flex gap-2"><span className="text-zinc-300">[10:18:49]</span> <span className="text-emerald-400">EXTRACT</span> Sq Footage → 2,284 sq ft</div>
            <div className="flex gap-2 animate-pulse"><span className="text-zinc-300">[10:19:02]</span> <span className="text-amber-400">PROCESS</span> Analyzing seller disclosure clauses...</div>
            <div className="flex gap-2"><span className="text-zinc-300">[10:19:15]</span> <span className="text-purple-400">MAP</span> Geocoding Austin property coordinates...</div>
          </div>
        </div>
      </div>
      <div className="p-5 border-t border-zinc-100 bg-white shrink-0">
        <button onClick={onFinalize} className="w-full py-4 bg-zinc-900 text-white rounded-lg font-bold text-[11px] uppercase tracking-[0.2em] hover:bg-zinc-800 transition-all flex items-center justify-center gap-3 shadow-xl shadow-zinc-200 group">
          Finalize & Next
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#EEF1F6] text-zinc-900 antialiased flex flex-col">
      {/* Header */}
      <header className="h-20 flex items-center justify-between px-4 lg:px-8 border-b border-zinc-100 bg-white shrink-0 z-30">
        <div className="flex items-center gap-2 lg:gap-4">
          <button onClick={onNavigateDashboard} className="flex items-center gap-2 px-3 py-1.5 hover:bg-zinc-50 rounded-lg transition-all group">
            <ArrowLeft className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-900 group-hover:-translate-x-0.5 transition-transform" />
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest group-hover:text-zinc-900 hidden sm:inline">Dashboard</span>
          </button>
          <div className="text-zinc-200 font-light text-xl hidden sm:block">/</div>
          <h1 className="text-lg lg:text-2xl font-semibold tracking-tight text-[#3A3A2E]">Document Intake</h1>
        </div>
        <div className="flex items-center gap-3">
          {/* Mobile queue toggle */}
          <button onClick={() => setShowMobileQueue(true)} className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 rounded-lg text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
            <List className="w-3.5 h-3.5" />
            Queue
          </button>
          <div className="hidden lg:flex items-center gap-6 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
            <span className="flex items-center gap-2">
              <Clock className="w-3 h-3" />
              Last Saved Mar 25, 2026 • 10:24 AM CT
            </span>
            <button onClick={onClearAll} className="hover:text-zinc-900 transition-colors flex items-center gap-2">
              <RotateCcw className="w-3 h-3" />
              Clear All Data
            </button>
          </div>
        </div>
      </header>

      {/* Desktop layout — unchanged */}
      <div className="hidden lg:flex gap-[10px] p-[10px]" style={{ height: "calc(100vh - 80px - 20px)" }}>
        {/* Left sidebar */}
        <aside className="w-80 border border-zinc-200 bg-[#F9F8F6] flex flex-col shrink-0 z-20 rounded-2xl overflow-hidden h-full">
          {listingQueueContent}
        </aside>

        {/* Main upload area */}
        <main className="flex-1 flex flex-col bg-[#EEF1F6] overflow-hidden h-full p-6">
          <input type="file" id="file-upload" className="hidden" multiple onChange={onFileChange} />
          <motion.div layout onClick={onButtonClick} onDragEnter={onDragEnter} onDragLeave={onDragLeave} onDragOver={onDragOver} onDrop={onDrop}
            className={`flex-1 bg-white rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 border-2 border-dashed ${dropFocus ? "border-blue-400 ring-4 ring-blue-100 scale-[1.01]" : dragActive ? "border-blue-400 bg-blue-50/20" : "border-zinc-200/80 hover:border-blue-200"}`}>
            <div className="pointer-events-none flex flex-col items-center text-center w-full max-w-sm px-8">
              <CloudUpload className={`mb-6 transition-transform duration-300 ${dragActive ? "text-blue-600 scale-110" : "text-blue-500"}`} style={{ width: 62, height: 62 }} strokeWidth={2} />
              <h3 className="text-2xl font-bold text-zinc-900 mb-2 tracking-tight">{dragActive ? "Drop your files here" : "Click to upload or drag and drop"}</h3>
              <p className="text-sm text-zinc-400 uppercase tracking-widest mb-10">PDF, DOC, DOCX, JPG, PNG UP TO 30MB</p>
              <div className="h-px bg-zinc-100 w-full mb-8" />
              <p className="text-sm font-semibold text-zinc-800 mb-6">Recommended Documents</p>
              <div className="grid grid-cols-2 gap-y-[0.6rem] gap-x-[2rem] mx-auto">
                <DocType icon={<FileText style={{ width: 12, height: 12, color: "#3b82f6" }} />} label="Listing Agreements" />
                <DocType icon={<ShieldCheck style={{ width: 12, height: 12, color: "#f59e0b" }} />} label="Seller's Disclosure" />
                <DocType icon={<Landmark style={{ width: 12, height: 12, color: "#22c55e" }} />} label="Tax Records" />
                <DocType icon={<Map style={{ width: 12, height: 12, color: "#f59e0b" }} />} label="Floor Plans & Surveys" />
                <DocType icon={<StickyNote style={{ width: 12, height: 12, color: "#8b5cf6" }} />} label="Property Information Notes" />
                <DocType icon={<ImageIcon style={{ width: 12, height: 12, color: "#ec4899" }} />} label="Property Photos" />
              </div>
            </div>
          </motion.div>
        </main>

        {/* Right extraction panel */}
        <AnimatePresence>
          {isUploaded && (
            <motion.aside initial={{ x: 400, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 400, opacity: 0 }} transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="w-[420px] border border-zinc-200 bg-white flex flex-col shrink-0 z-20 rounded-2xl overflow-hidden h-full">
              {extractionContent}
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile / Tablet layout */}
      <div className="lg:hidden flex flex-col overflow-hidden" style={{ height: "calc(100vh - 80px)" }}>
        <main className="flex flex-col p-3 min-h-0" style={{ height: isUploaded ? "25%" : "100%" }}>
          <input type="file" id="file-upload-mobile" className="hidden" multiple onChange={onFileChange} />
          <motion.div layout
            onClick={() => { const i = document.getElementById("file-upload-mobile") as HTMLInputElement; if (i) i.click(); }}
            onDragEnter={onDragEnter} onDragLeave={onDragLeave} onDragOver={onDragOver} onDrop={onDrop}
            className={`h-full bg-white rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 border-2 border-dashed ${dropFocus ? "border-blue-400 ring-4 ring-blue-100" : dragActive ? "border-blue-400 bg-blue-50/20" : "border-zinc-200/80"}`}>
            <div className="pointer-events-none flex flex-col items-center text-center px-4">
              <CloudUpload className={`mb-2 transition-transform duration-300 ${dragActive ? "text-blue-600 scale-110" : "text-blue-500"}`} style={{ width: 32, height: 32 }} strokeWidth={2} />
              <p className="text-sm font-bold text-zinc-900 tracking-tight">{dragActive ? "Drop files here" : "Tap to upload"}</p>
              <p className="text-[10px] text-zinc-400 uppercase tracking-widest mt-0.5">PDF · DOC · JPG · PNG</p>
            </div>
          </motion.div>
        </main>

        {/* Mobile extraction panel — fills remaining space below upload */}
        <AnimatePresence>
          {isUploaded && (
            <motion.div initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "100%", opacity: 0 }} transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="flex-1 bg-white border-t border-zinc-200 flex flex-col overflow-hidden min-h-0">
              {extractionContent}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile queue drawer */}
      <AnimatePresence>
        {showMobileQueue && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              onClick={() => setShowMobileQueue(false)} />
            <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-80 bg-[#F9F8F6] border-r border-zinc-200 flex flex-col lg:hidden">
              <div className="flex items-center justify-between p-4 border-b border-zinc-100">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Listing Queue</span>
                <button onClick={() => setShowMobileQueue(false)} className="p-1 hover:bg-zinc-100 rounded-lg text-zinc-400">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 p-4 space-y-4 overflow-y-auto no-scrollbar">
                <button onClick={() => { handleAddListing(); setShowMobileQueue(false); }} className="w-full py-4 border-2 border-dashed border-zinc-200 rounded-xl text-zinc-400 text-[11px] font-bold uppercase tracking-widest hover:border-zinc-300 hover:text-zinc-500 transition-all flex items-center justify-center gap-2">
                  <Plus className="w-3 h-3" />
                  Add Another Listing
                </button>
                {listings.map((listing, index) => {
                  const isActive = (index === 0 && listing.status !== "Completed") || (index > 0 && listings[index - 1].status === "Completed" && listing.status !== "Completed");
                  return (
                    <div key={listing.id} className={`bg-white p-4 rounded-xl border-2 shadow-sm relative cursor-pointer ${isActive ? "border-[#5A5A40]/20" : "border-zinc-100"}`}>
                      {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#5A5A40] rounded-l-xl" />}
                      <div className="flex justify-between items-start mb-1">
                        <div className="flex flex-col">
                          {isActive && <span className="text-[8px] font-black text-[#5A5A40] uppercase tracking-[0.2em] mb-1">Active Intake</span>}
                          <h3 className="text-base font-semibold leading-tight">{listing.address}</h3>
                        </div>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${listing.status === "Waiting" ? "bg-zinc-100 text-zinc-500" : listing.status === "Ready" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : listing.status === "Completed" ? "bg-blue-50 text-blue-600 border border-blue-100" : "bg-amber-50 text-amber-600 border border-amber-100"}`}>
                          {listing.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400">{listing.city} · {listing.price}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Photo Gallery Modal */}
      <AnimatePresence>
        {showPhotoModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4 sm:px-6 py-16"
            onClick={() => setShowPhotoModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white rounded-2xl w-full max-w-2xl flex flex-col shadow-2xl" style={{ maxHeight: "calc(100vh - 8rem)" }}
              onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 shrink-0">
                <div>
                  <p className="text-sm font-bold text-zinc-800 tracking-tight">1284 Barton Hills Dr</p>
                  <p className="text-[10px] text-zinc-400 font-medium uppercase tracking-widest mt-0.5">9 photos uploaded</p>
                </div>
                <button onClick={() => setShowPhotoModal(false)} className="p-1.5 hover:bg-zinc-100 rounded-lg transition-colors text-zinc-400 hover:text-zinc-900">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto no-scrollbar">
                <div className="grid grid-cols-3 gap-3">
                  {photos.map(({ bg, label }) => (
                    <div key={label} className={`relative aspect-square rounded-xl ${bg} overflow-hidden flex items-center justify-center group cursor-pointer`}>
                      <ImageIcon className="w-8 h-8 text-zinc-300 group-hover:scale-110 transition-transform" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                      <span className="absolute bottom-0 left-0 right-0 text-center text-[9px] font-bold text-zinc-500 uppercase tracking-wider bg-white/80 py-1">{label}</span>
                      <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-400 shadow-sm" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
