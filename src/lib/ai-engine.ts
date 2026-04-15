export interface AIEngineInput {
  tasks: number;
  prs: number;
  attendance: number;
  trend: number[];
}

export interface AIEngineOutput {
  score: number;
  rating: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  prediction: number;
  confidence: number;
  biasFlag: boolean;
  explanation: string[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

export function calculatePerformance(input: AIEngineInput): AIEngineOutput {
  const { tasks, prs, attendance, trend } = input;

  // 1. Normalize values (assuming max tasks/prs/attendance are sliders 0-100)
  // Input values are already 0-100 from sliders
  
  // 2. Base score: (tasks * 0.4) + (prs * 0.3) + (attendance * 0.3)
  let score = (tasks * 0.4) + (prs * 0.3) + (attendance * 0.3);

  // 3. Trend penalty: If trend drops > 15% in last month -> reduce score
  const lastTrend = trend[trend.length - 1] || 0;
  const prevTrend = trend[trend.length - 2] || lastTrend;
  const trendDrop = prevTrend > 0 ? ((prevTrend - lastTrend) / prevTrend) * 100 : 0;
  
  const explanation: string[] = ["Analyzing performance signals...", "Processing GitHub & Jira activity..."];

  if (trendDrop > 15) {
    score -= (score * 0.1);
    explanation.push(`Detected a significant performance drop of ${trendDrop.toFixed(1)}% compared to last period.`);
  }

  // 4. Risk detection
  let riskLevel: 'Low' | 'Medium' | 'High' | 'Critical' = 'Low';
  const risks: string[] = [];
  
  if (attendance < 90) {
    riskLevel = 'Medium';
    risks.push('Burnout risk detected due to declining attendance.');
  }
  
  if (trendDrop > 10) {
    riskLevel = riskLevel === 'Medium' ? 'High' : 'Medium';
    risks.push('Performance decline risk identified.');
  }

  if (score < 40) riskLevel = 'Critical';

  explanation.push("Detecting anomalies...", "Calculating intelligence score...");

  // 5. Prediction: Estimate future score using trend slope
  // Simple linear extrapolation for demo purposes
  const slope = lastTrend - prevTrend;
  const prediction = Math.max(0, Math.min(100, score + slope));

  // 6. Bias detection: If one metric > 60% influence -> bias flag
  // In our formula (0.4, 0.3, 0.3), no single metric dominates by > 60% 
  // but let's simulate it if input values are extremely skewed
  const totalInput = tasks + prs + attendance;
  const biasFlag = (tasks / totalInput > 0.6) || (prs / totalInput > 0.6) || (attendance / totalInput > 0.6);

  // Dynamic Rating
  let rating = "Exceeds Expectations";
  if (score < 50) rating = "Needs Improvement";
  else if (score < 75) rating = "Meets Expectations";
  else if (score > 90) rating = "Top Performer";

  // Dynamic Insights
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const recommendations: string[] = [];

  if (tasks > 80) strengths.push("Exceptional task ownership and delivery velocity.");
  if (prs > 80) strengths.push("Strong collaborative footprint in technical reviews.");
  if (attendance > 95) strengths.push("Highly consistent engagement and reliability.");

  if (trendDrop > 15) weaknesses.push("Significant decline in output consistency.");
  if (attendance < 85) weaknesses.push("Potential engagement risk observed.");
  if (tasks < 40) weaknesses.push("Sub-optimal task completion rates.");

  if (attendance < 90) recommendations.push("Schedule a wellness-check/load-balancing session.");
  if (prs < 50) recommendations.push("Encourage more peer-review participation.");
  if (score < 60) recommendations.push("Review current workload and blockers.");

  explanation.push("Generating AI insights...");

  return {
    score: Math.round(score),
    rating,
    riskLevel,
    prediction: Math.round(prediction),
    confidence: 0.94, // Mock confidence
    biasFlag,
    explanation,
    strengths: strengths.length > 0 ? strengths : ["Maintaining baseline standards"],
    weaknesses: weaknesses.length > 0 ? weaknesses : ["No critical weaknesses detected"],
    recommendations: recommendations.length > 0 ? recommendations : ["Maintain current momentum"]
  };
}
