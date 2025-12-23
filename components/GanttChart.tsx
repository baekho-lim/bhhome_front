import { traditionalGantt, bhGantt } from "@/content/site";

export function TraditionalGantt() {
  const { title, lanes, totalWeeks } = traditionalGantt;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 lg:p-8 shadow-lg">
      <h3 className="text-lg font-bold text-slate-900 mb-6">{title}</h3>

      {/* Week headers */}
      <div className="mb-4 overflow-x-auto">
        <div className="min-w-[600px]">
          <div className="flex gap-1 mb-2 pl-24">
            {Array.from({ length: totalWeeks }, (_, i) => (
              <div
                key={i}
                className="flex-1 text-xs text-slate-400 text-center"
              >
                {i + 1}
              </div>
            ))}
          </div>

          {/* Lanes */}
          <div className="space-y-2">
            {lanes.map((lane, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-20 text-sm font-medium text-slate-600 truncate flex-shrink-0">
                  {lane.name}
                </div>
                <div className="flex-1 flex gap-0.5 h-8 bg-slate-50 rounded">
                  {Array.from({ length: totalWeeks }, (_, weekIndex) => {
                    const week = weekIndex + 1;
                    const isActive = week >= lane.start && week <= lane.end;
                    const isRevision = lane.segments?.some(
                      (s) => week >= s.start && week <= s.end
                    );

                    return (
                      <div
                        key={weekIndex}
                        className={`flex-1 rounded-sm transition-all ${
                          isRevision
                            ? `${lane.color} opacity-60`
                            : isActive
                            ? lane.color
                            : "bg-transparent"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-slate-100">
        {lanes.map((lane, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-sm ${lane.color}`} />
            <span className="text-xs text-slate-500">{lane.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BHGantt() {
  const { title, lanes } = bhGantt;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl border-2 border-indigo-200 p-6 lg:p-8 shadow-xl">
      <h3 className="text-lg font-bold text-indigo-900 mb-6">{title}</h3>

      <div className="space-y-4">
        {lanes.map((lane, index) => (
          <div key={index} className="relative">
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 ${lane.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg flex-shrink-0`}
              >
                {lane.name}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap gap-2">
                  {lane.tasks.map((task, taskIndex) => (
                    <span
                      key={taskIndex}
                      className="inline-flex items-center px-3 py-1.5 bg-white border border-indigo-100 text-sm text-slate-700 rounded-lg shadow-sm"
                    >
                      {task}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {/* Connector line */}
            {index < lanes.length - 1 && (
              <div className="absolute left-6 top-12 w-0.5 h-4 bg-indigo-200" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-indigo-100">
        <p className="text-sm text-indigo-700 font-medium">
          4주 만에 MVP 배포 완료
        </p>
      </div>
    </div>
  );
}

// Comparison section showing both charts
export default function GanttComparison() {
  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <TraditionalGantt />
      <BHGantt />
    </div>
  );
}
