import { motion } from "motion/react";
import { Building2, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export function PropertyExtractionCard({
  address, city, status, progress, active = false, error = false,
}: {
  address: string; city: string; status: string; progress: number; active?: boolean; error?: boolean;
}) {
  return (
    <div className={`p-2 rounded-lg border transition-all mb-2 duration-500 ${active ? "border-blue-200/60 bg-blue-50/10 shadow-sm" : error ? "border-red-100 bg-red-50/5" : "border-zinc-100 hover:border-zinc-200"}`}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-4">

          <div className="overflow-hidden">
            <div className="flex items-center gap-2 mt-0.5 mb-1">
            <p className="text-sm font-bold text-zinc-800 truncate tracking-tight">{address}</p>
              <p className={`text-[9px] font-bold uppercase tracking-widest ${error ? "text-red-500" : progress === 100 ? "text-emerald-500" : "text-blue-500"}`}>
                {status}
              </p>
              {active && <Loader2 className="w-2.5 h-2.5 text-blue-500 animate-spin" />}
            </div>
            <p className="text-[10px] text-zinc-400 font-medium">{city}</p>
          </div>
        </div>
        {error ? (
          <AlertCircle className="w-4 h-4 text-red-400" />
        ) : progress === 100 ? (
          <CheckCircle className="w-4 h-4 text-emerald-500" />
        ) : (
          <div className="text-[10px] font-bold text-zinc-300">{progress}%</div>
        )}
      </div>
      <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className={`h-full rounded-full ${error ? "bg-red-400" : progress === 100 ? "bg-emerald-500" : "bg-blue-500"}`}
        />
      </div>
    </div>
  );
}
