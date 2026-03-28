import { DragEvent, ChangeEvent } from "react";
import { motion } from "motion/react";
import { Bell, CloudUpload, FileText, ShieldCheck, Landmark, Map, StickyNote, Image as ImageIcon } from "lucide-react";
import { DocType } from "../components/DocType";

interface Props {
  dragActive: boolean;
  onNavigateIntake: () => void;
  onDragOver: (e: DragEvent) => void;
  onDragLeave: (e: DragEvent) => void;
  onDrop: (e: DragEvent) => void;
  onFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default function Dashboard({ dragActive, onNavigateIntake, onDragOver, onDragLeave, onDrop, onFileChange }: Props) {
  return (
    <div className="min-h-screen bg-[#EEF1F6] text-zinc-900 antialiased flex flex-col overflow-y-auto">
      {/* Top bar */}
      <header className="h-14 flex items-center justify-between px-8 shrink-0">
        <span className="text-sm font-semibold text-zinc-400 tracking-tight">EstateFlow</span>
        <div className="flex items-center gap-3">
          <button className="w-8 h-8 rounded-full bg-white/60 border border-zinc-200/60 flex items-center justify-center text-zinc-400 hover:text-zinc-700 transition-colors">
            <Bell className="w-3.5 h-3.5" />
          </button>
          <div className="w-8 h-8 rounded-full bg-[#5A5A40] flex items-center justify-center text-white font-semibold text-[10px]">
            UB
          </div>
        </div>
      </header>

      {/* Centered content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center max-w-[800px] w-full"
        >
          <h1 className="text-3xl font-semibold text-zinc-800 mb-3 tracking-tight">
            Welcome to Document Intake
          </h1>
          <p className="text-sm text-zinc-500 leading-relaxed mb-8 max-w-lg">
            Your centralized hub for property document processing. Add your first listing to begin automated data extraction and listing preparation.
          </p>

          {/* Upload block */}
          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`w-full flex flex-col items-center p-10 bg-white border-2 border-dashed rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.06)] cursor-pointer transition-all duration-300 mb-10
              ${dragActive ? "border-blue-400 bg-blue-50/20" : "border-zinc-200 hover:border-blue-200 hover:shadow-[0_35px_70px_rgba(0,0,0,0.08)]"}`}
          >
            <label className="w-full flex flex-col items-center justify-center cursor-pointer">
              <input type="file" className="hidden" multiple accept=".pdf,.txt,.docx,.jpeg,.jpg,.png" onChange={onFileChange} />
              <div className="mb-3">
                <CloudUpload
                  className={`transition-colors duration-300 ${dragActive ? "text-blue-600" : "text-blue-500"}`}
                  style={{ width: 62, height: 62 }} strokeWidth={2}
                />
              </div>
              <p className="text-[1.2rem] font-semibold text-zinc-900 mb-[0.35rem]">
                {dragActive ? "Drop your files here" : "Click to upload or drag and drop"}
              </p>
              <p className="text-[14px] text-zinc-400 uppercase tracking-wide">
                PDF, DOC, DOCX, JPG, PNG up to 30MB
              </p>
            </label>

            <div className="w-full flex justify-center my-4">
              <div className="w-[80%] h-px bg-zinc-100" />
            </div>

            <div className="w-full flex flex-col items-center">
              <h3 className="text-[0.85rem] font-medium text-zinc-800 mb-[0.7rem]">Recommended Documents</h3>
              <div className="grid grid-cols-2 gap-y-[0.6rem] gap-x-[2rem] mx-auto">
                <DocType icon={<FileText style={{ width: 12, height: 12, color: "#3b82f6" }} />} label="Listing Agreements" />
                <DocType icon={<ShieldCheck style={{ width: 12, height: 12, color: "#f59e0b" }} />} label="Seller's Disclosure" />
                <DocType icon={<Landmark style={{ width: 12, height: 12, color: "#22c55e" }} />} label="Tax Records" />
                <DocType icon={<Map style={{ width: 12, height: 12, color: "#f59e0b" }} />} label="Floor Plans & Surveys" />
                <DocType icon={<StickyNote style={{ width: 12, height: 12, color: "#8b5cf6" }} />} label="Property Information Notes" />
                <DocType icon={<ImageIcon style={{ width: 12, height: 12, color: "#ec4899" }} />} label="Property Photos" />
              </div>
            </div>
          </div>

          {/* 3-step process */}
          <div className="grid grid-cols-3 gap-8 w-full text-left border-t border-zinc-200/60 pt-10 max-sm:grid-cols-1 max-sm:gap-6">
            <div>
              <p className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-[0.18em] mb-2">01. Upload</p>
              <p className="text-xs text-zinc-500 leading-relaxed">Drop PDFs, images, or ZIP files directly into the portal.</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-[0.18em] mb-2">02. Extract</p>
              <p className="text-xs text-zinc-500 leading-relaxed">AI identifies property details and populates your listing data.</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#5A5A40] uppercase tracking-[0.18em] mb-2">03. Review</p>
              <p className="text-xs text-zinc-500 leading-relaxed">Verify extracted values and confirm for MLS export.</p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
