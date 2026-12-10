import { fn } from "storybook/test";

import preview from "@/.storybook/preview";
import { FirstTraceNextStep } from "./FirstTraceNextStep";

const meta = preview.meta({
  component: FirstTraceNextStep,
  args: { onConnectModel: fn(), onDismiss: fn() },
});

export const Shown = meta.story({});
