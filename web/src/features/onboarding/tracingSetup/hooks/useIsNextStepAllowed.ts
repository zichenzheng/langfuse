import { useUiCustomization } from "@/src/ee/features/ui-customization/useUiCustomization";
import { useHasProjectAccess } from "@/src/features/rbac/utils/checkProjectAccess";
import { useIsMobile } from "@/src/hooks/use-mobile";

/** Whether the table may offer "Connect a model": the person can add a model connection, evaluation isn't hidden from the navigation, and the screen is wider than a phone's, whose title row has no room for it. */
export function useIsNextStepAllowed(projectId: string): boolean {
  const canAddConnection = useHasProjectAccess({
    projectId,
    scope: "llmApiKeys:create",
  });
  const uiCustomization = useUiCustomization();
  const isPhone = useIsMobile();
  const isEvaluationVisible =
    !uiCustomization || uiCustomization.visibleModules.includes("evaluation");
  return canAddConnection && isEvaluationVisible && !isPhone;
}
