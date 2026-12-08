import type { ReactNode } from "react";
import { Fragment } from "react";

import { cn } from "@/lib/cn";
import type { ImpactStat } from "@/features/impact/data/stats";

interface StatCardProps {
  stat: ImpactStat;
  className?: string;
  /** Rendered above the value (e.g. the map pin). */
  icon?: ReactNode;
}

export function StatCard({ stat, className, icon }: StatCardProps) {
  return (
    <div className={cn("stat-card", `stat-${stat.id}`, className)}>
      {icon}
      <p className="stat-value">{stat.value}</p>
      {stat.lines.length > 0 && (
        <p className="stat-label">
          {stat.lines.map((line, index) => (
            <Fragment key={line}>
              {index > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </p>
      )}
    </div>
  );
}
