export interface OptimizationItem {
  category: 'Reduce' | 'Reuse' | 'Recycle';
  title: string;
  description: string;
  impactScore: number; // 1-100
  feasibility: 'High' | 'Medium' | 'Low';
  estimatedValue: number; // USD
}

export interface CompositionItem {
  name: string;
  value: number; // percentage or weight
  color: string;
}

export interface Partner {
  name: string;
  type: string;
  location: string;
  matchScore: number;
}

export interface AnalysisResult {
  wasteType: string;
  summary: string;
  composition: CompositionItem[];
  optimizationPlan: OptimizationItem[];
  financials: {
    currentDisposalCost: number;
    potentialSavings: number;
    potentialRevenue: number;
    netBenefit: number;
  };
  environmentalImpact: {
    co2Reduction: number; // tons
    landfillDiverted: number; // tons
  };
  partners: Partner[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}