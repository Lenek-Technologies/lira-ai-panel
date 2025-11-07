export function formatPredictions(apiData: any) {
  if (!apiData) return [];

  const entries = Object.entries(apiData)
    .filter(([key]) => !key.includes('heatmap_url') && key !== 'instance_id')
    .map(([label, value]) => ({
      label,
      value: typeof value === 'number' ? value.toFixed(3) : value,
    }));

  const heatmaps = Object.entries(apiData)
    .filter(([key]) => key.includes('heatmap_url'))
    .map(([label, value]) => ({
      label,
      value,
    }));

  return { predictions: entries, heatmaps };
}
