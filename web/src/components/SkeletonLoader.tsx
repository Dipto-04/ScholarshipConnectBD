import React from "react";

export function PageSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50/50 animate-pulse">
      {/* Header bar skeleton */}
      <div className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-slate-200 rounded-xl"></div>
          <div className="w-32 h-4 bg-slate-200 rounded"></div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-20 h-8 bg-slate-100 rounded-xl"></div>
          <div className="w-8 h-8 bg-slate-200 rounded-full"></div>
        </div>
      </div>

      {/* Main body skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="h-10 w-48 bg-slate-200 rounded-xl"></div>
        <div className="h-5 w-80 bg-slate-200 rounded-lg"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="md:col-span-2 space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-28 bg-white border border-slate-100 rounded-2xl p-4 flex flex-col justify-center space-y-3 shadow-xs">
                <div className="h-4 w-3/4 bg-slate-200 rounded"></div>
                <div className="h-3 w-1/2 bg-slate-100 rounded"></div>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <div className="h-48 bg-white border border-slate-100 rounded-2xl p-4 shadow-xs"></div>
            <div className="h-36 bg-white border border-slate-100 rounded-2xl p-4 shadow-xs"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContentSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-4 animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-28 border border-slate-100 rounded-2xl bg-slate-50/60 p-4 flex flex-col justify-center space-y-3">
          <div className="h-4 w-2/3 bg-slate-200 rounded"></div>
          <div className="h-3 w-1/3 bg-slate-100 rounded"></div>
        </div>
      ))}
    </div>
  );
}
