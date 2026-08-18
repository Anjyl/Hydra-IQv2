import type { Component, PumpModel, PumpSeries } from "@/contexts/DataContext";

export interface CatalogueIntegrityInput {
  pumpSeries: PumpSeries[];
  pumpModels: PumpModel[];
  components: Component[];
}

/**
 * Returns blocking data-quality issues for the seeded catalogue graph.
 * This intentionally treats incomplete identifiers as warnings only when the
 * record is explicitly marked needs-verification; unmarked incomplete values
 * are considered unsafe to display as authoritative catalogue data.
 */
export function findCatalogueIntegrityIssues({
  pumpSeries,
  pumpModels,
  components,
}: CatalogueIntegrityInput): string[] {
  const issues: string[] = [];
  const unique = (values: string[]) => new Set(values).size === values.length;

  if (!unique(pumpSeries.map(series => series.id))) issues.push("Duplicate pump-series IDs");
  if (!unique(pumpModels.map(model => model.id))) issues.push("Duplicate pump-model IDs");
  if (!unique(components.map(component => component.id))) issues.push("Duplicate component IDs");

  const seriesIds = new Set(pumpSeries.map(series => series.id));
  const modelIds = new Set(pumpModels.map(model => model.id));

  for (const model of pumpModels) {
    if (!seriesIds.has(model.seriesId)) issues.push(`Model ${model.id} references missing series ${model.seriesId}`);
    if (!model.cataloguePages) issues.push(`Model ${model.id} has no catalogue source pages`);
  }

  for (const component of components) {
    if (!modelIds.has(component.pumpModelId)) issues.push(`Component ${component.id} references missing model ${component.pumpModelId}`);
    const identifier = component.gpmUniqueNo ?? component.partNumber;
    const incomplete = !identifier || identifier.includes("??") || identifier.includes("<") || identifier.includes(">") || identifier.endsWith("-?");
    if (incomplete && component.catalogueStatus !== "needs-verification") {
      issues.push(`Component ${component.id} has an incomplete identifier without needs-verification status`);
    }
    if (!component.cataloguePages) issues.push(`Component ${component.id} has no catalogue source pages`);
  }

  return issues;
}
