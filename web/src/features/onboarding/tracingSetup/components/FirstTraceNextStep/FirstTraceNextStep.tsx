import { X } from "@langfuse/icons";

import { Button } from "@/src/components/design-system/Button/Button";
import { IconButton } from "@/src/components/design-system/IconButton/IconButton";

/** The one next step after a first trace: connect a model for a first eval, with a close. */
export function FirstTraceNextStep({
  onConnectModel,
  onDismiss,
}: {
  onConnectModel: () => void;
  onDismiss: () => void;
}) {
  return (
    <span role="group" aria-label="Next step" className="flex items-center">
      <Button
        variant="outline"
        size="sm"
        text="Connect a model to run your first eval"
        onClick={onConnectModel}
      />
      <IconButton
        icon={X}
        label="Close next step"
        variant="plain"
        size="sm"
        onClick={onDismiss}
      />
    </span>
  );
}
