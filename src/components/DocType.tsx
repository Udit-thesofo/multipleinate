import { ReactNode } from "react";

export function DocType({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-[0.35rem]">
      {icon}
      <span className="text-[0.8rem] text-zinc-700 whitespace-nowrap">{label}</span>
    </div>
  );
}
