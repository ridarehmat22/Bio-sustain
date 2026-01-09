
export interface YieldItem {
  name: string;
  whatIsThis: string;
  howItsUsed: string;
  potentialScore: number; // 0-100 for graph
  marketValue: string;
}

export interface ImpactData {
  carbonLevel: string;
  waterUsage: string;
  ecoScore: number; // 0-100 for graph
  greenTip: string;
}

export interface OptimizationTip {
  focus: string;
  action: string;
  whyItWorks: string;
}

export interface GrowthPoint {
  time: string;
  density: number;
}

export interface MicrobeAnalysis {
  microbeName: string;
  generalDescription: string;
  yields: YieldItem[];
  environmentalImpact: ImpactData;
  optimizationTips: OptimizationTip[];
  simulatedGrowth: GrowthPoint[];
  labObservations: string;
}

export interface CsvData {
  headers: string[];
  rows: Record<string, any>[];
}
