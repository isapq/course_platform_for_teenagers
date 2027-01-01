export function findStepTitle(dataCourse: any[], step_id: string) {
    const currentCourse = dataCourse.find((item) =>
        item.steps.some((step) => step.id === step_id)
    );

    const currentStep = currentCourse?.steps.find(
        (step) => step.id === step_id
    );

    return currentStep?.title;
}