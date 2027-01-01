
'use client';

import { Button } from "@mui/material";
import { useRouter } from "next/navigation";

import { firstStepGrade } from "@/utils/firstStepGrade";
import { findNextStep } from "@/utils/findNextStep";

type ButtonContinueOrStartProps = {
  dataCourse: Record<string, unknown>;
  stepProgressData: {
    stepProgress: {
      step_id?: string;
    } | null;
  } | null;
};

export const ButtonContinueOrStart = ({
  dataCourse,
  stepProgressData,
}: ButtonContinueOrStartProps) => {
  const router = useRouter();
  const lastStepId = stepProgressData?.stepProgress?.step_id;
  const isContinue = Boolean(lastStepId);

  const nextStep = lastStepId ? findNextStep(dataCourse, lastStepId) : undefined;

  const handleClick = () => {
    if (isContinue && lastStepId) {
      if (!nextStep) return;

      const finishParam = nextStep.is_finish_step ? "&isFinishStep=true" : "";

      router.push(`/licao?step_id=${nextStep.id}${finishParam}`);
      return;
    }

    const firstStep = firstStepGrade(dataCourse);

    if (firstStep) {
      router.push(`/licao?step_id=${firstStep}`);
    }
  };

  return (
    <Button onClick={handleClick}>
      {!isContinue ? "Começar o aprendizado!!" : "Continuar"}
    </Button>
  );
};
