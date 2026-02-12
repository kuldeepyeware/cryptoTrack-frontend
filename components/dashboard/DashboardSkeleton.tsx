"use client";

export default function DashboardSkeleton() {
  return (
    <div className="pt-20 pb-16 px-6">
      <div className="max-w-7xl mx-auto animate-pulse">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="space-y-2">
            <div className="h-8 w-56 bg-slate-800 rounded-lg"></div>
            <div className="h-4 w-40 bg-slate-800/50 rounded"></div>
          </div>
          <div className="flex gap-2">
            <div className="h-9 w-20 bg-slate-800 rounded-lg"></div>
            <div className="h-9 w-28 bg-slate-800 rounded-lg"></div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 bg-[#111827] border border-[#1e293b] rounded-xl p-5">
              <div className="w-9 h-9 bg-slate-800 rounded-lg mb-3"></div>
              <div className="h-3 w-16 bg-slate-800/50 rounded mb-2"></div>
              {/* <div className="h-6 w-24 bg-slate-800 rounded"></div> */}
            </div>
          ))}
        </div>

        {/* Chart + Holdings */}
        <div className="grid lg:grid-cols-2 gap-4 mb-8">
          <div className="h-[360px] bg-[#111827] border border-[#1e293b] rounded-xl p-6">
            <div className="h-4 w-32 bg-slate-800 rounded mb-6"></div>
            <div className="flex justify-center items-center h-52">
              <div className="w-40 h-40 rounded-full border-[16px] border-slate-800"></div>
            </div>
          </div>
          <div className="h-[360px] bg-[#111827] border border-[#1e293b] rounded-xl p-6">
            <div className="h-4 w-28 bg-slate-800 rounded mb-5"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex justify-between items-center py-2">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 bg-slate-800 rounded-full"></div>
                    <div className="space-y-1.5">
                      <div className="h-3.5 w-10 bg-slate-800 rounded"></div>
                      <div className="h-2.5 w-16 bg-slate-800/50 rounded"></div>
                    </div>
                  </div>
                  <div className="h-4 w-14 bg-slate-800 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div>
          <div className="h-5 w-24 bg-slate-800 rounded mb-4"></div>
          <div className="bg-[#111827] border border-[#1e293b] rounded-xl overflow-hidden">
            <div className="h-10 bg-slate-800/30"></div>
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-14 border-t border-[#1e293b] flex items-center px-5 gap-6">
                <div className="w-9 h-9 bg-slate-800 rounded-full"></div>
                <div className="flex-1 h-3 bg-slate-800 rounded"></div>
                <div className="w-16 h-3 bg-slate-800 rounded"></div>
                <div className="w-16 h-3 bg-slate-800 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
