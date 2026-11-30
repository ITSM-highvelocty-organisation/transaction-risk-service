const latencyBuckets = [[10, 'fast'], [50, 'normal'], [200, 'slow']];

function toLatencyBucket(latencyMs) {
  return latencyBuckets.find(([upperBoundMs]) => latencyMs < upperBoundMs)?.[1] ?? 'critical';
}

export function recordRiskDecision({decision, riskScore, ruleVersion, latencyMs, error, traceId}) {
  return {event: 'risk.decision', decision, riskScore, ruleVersion, latencyMs, latencyBucket: toLatencyBucket(latencyMs), errorClass: error?.constructor?.name ?? null, failure: error ? 1 : 0, approved: decision === 'APPROVE' ? 1 : 0, review: decision === 'REVIEW' ? 1 : 0, declined: decision === 'DECLINE' ? 1 : 0, traceId};
}
