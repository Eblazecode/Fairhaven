"use client";

import { SmartImage } from "./SmartImage";

export function Loader({ label = "Loading FHMR®" }: { label?: string }) {
  return (
    <div className="loader-cover">
      <div className="text-center">
        <div className="loader-logo-wrap mx-auto">
          <div className="loader-logo">
            <SmartImage src="/images/logo-enhanced.png" alt="Fair Haven Multi Resources logo" className="h-full w-full object-cover" width={220} height={220} />
          </div>
        </div>
        <p className="mt-5 text-sm font-semibold tracking-[.2em] text-white/75 uppercase">{label}</p>
      </div>
    </div>
  );
}
