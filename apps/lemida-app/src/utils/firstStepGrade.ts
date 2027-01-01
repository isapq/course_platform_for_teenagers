export function firstStepGrade(data: any[]) {
    return data?.[0]?.steps?.[0]?.id ?? null;
}