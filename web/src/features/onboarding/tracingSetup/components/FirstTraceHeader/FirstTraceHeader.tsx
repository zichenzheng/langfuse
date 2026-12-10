import { CreateLLMApiKeyDialogController } from "@/src/features/public-api/components/CreateLLMApiKeyDialogController";
import { usePostHogClientCapture } from "@/src/features/posthog-analytics/usePostHogClientCapture";
import { useIsNextStepAllowed } from "../../hooks/useIsNextStepAllowed";
import { selectVisit, useSetupVisitStore } from "../../store/setupVisitStore";
import { FirstTraceBadge } from "../FirstTraceBadge/FirstTraceBadge";
import { FirstTraceNextStep } from "../FirstTraceNextStep/FirstTraceNextStep";

/** The table's header in the visit a first trace arrived: "First trace received" and, once, the next step. */
export function FirstTraceHeader({ projectId }: { projectId: string }) {
  const capture = usePostHogClientCapture();
  const isAllowed = useIsNextStepAllowed(projectId);
  const isDismissed = useSetupVisitStore(
    (store) => selectVisit(projectId)(store).isNextStepDismissed,
  );
  const setupPath = useSetupVisitStore((store) => {
    const { setup } = selectVisit(projectId)(store);
    return setup.step === "setup" ? setup.path : null;
  });
  const dismissNextStep = useSetupVisitStore(
    (store) => store.actions.dismissNextStep,
  );

  const connectModel = (openDialog: () => void) => {
    dismissNextStep(projectId);
    capture("onboarding:tracing_next_step_clicked", { setupPath });
    openDialog();
  };
  const dismiss = () => {
    dismissNextStep(projectId);
    capture("onboarding:tracing_next_step_dismissed", { setupPath });
  };

  return (
    <>
      <FirstTraceBadge />
      {/* The controller outlives the button: the click hides it, and the dialog it opened stays. */}
      <CreateLLMApiKeyDialogController owner={{ scope: "project", projectId }}>
        {({ openDialog }) =>
          isAllowed && !isDismissed ? (
            <FirstTraceNextStep
              onConnectModel={() => connectModel(openDialog)}
              onDismiss={dismiss}
            />
          ) : null
        }
      </CreateLLMApiKeyDialogController>
    </>
  );
}
