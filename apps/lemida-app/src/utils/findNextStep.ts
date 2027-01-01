export function findNextStep(dataCourse: any[], step_id: string) {
  const phaseIndex = dataCourse.findIndex((phase) =>
    phase.steps?.some((step: any) => step.id === step_id)
  );
  if (phaseIndex === -1) return undefined;

  const steps = [...dataCourse[phaseIndex].steps].sort((a, b) => a.order - b.order);
  const stepIndex = steps.findIndex((step) => step.id === step_id);

  if (stepIndex < steps.length - 1) return steps[stepIndex + 1];

  const nextPhase = dataCourse[phaseIndex + 1];
  if (!nextPhase?.steps?.length) return undefined; // curso concluído
  return [...nextPhase.steps].sort((a, b) => a.order - b.order)[0];
}