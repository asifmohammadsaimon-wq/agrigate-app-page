export interface ImpactStat {
  id: "districts" | "branches" | "employees" | "farmers" | "birds" | "chickens" | "fish";
  value: string;
  /** Label lines, broken exactly as in the design. */
  lines: string[];
}

export const impactStats: Record<ImpactStat["id"], ImpactStat> = {
  districts: { id: "districts", value: "26+", lines: ["Active Districts"] },
  branches: { id: "branches", value: "10+", lines: ["Operational Branches", "Nationwide"] },
  employees: { id: "employees", value: "150+", lines: ["Employees", "working", "Nationwide"] },
  farmers: {
    id: "farmers",
    value: "25k+",
    lines: ["Registered", "Farmers", "& Growing", "Everyday"],
  },
  birds: { id: "birds", value: "500k+", lines: [] },
  chickens: { id: "chickens", value: "350k+", lines: ["Chickens Supplied", "Every Week"] },
  fish: {
    id: "fish",
    value: "50 Tons+",
    lines: ["Fishes Are Supplied", "Every Month All over", "Bangladesh"],
  },
};
