import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { type LockState } from "@/src/features/plan-locks/types";
import { LockedActionButton } from "./LockedActionButton";

const lock = vi.hoisted(() => ({ state: { kind: "open" } as LockState }));

vi.mock("@/src/features/plan-locks/hooks", () => ({
  useLock: () => ({
    state: lock.state,
    plan: "cloud:hobby",
    organizationId: "org-1",
  }),
}));

vi.mock("@/src/features/posthog-analytics/usePostHogClientCapture", () => ({
  usePostHogClientCapture: () => vi.fn(),
}));

const renderButton = (props: { hasAccess: boolean; isAlwaysOpen?: boolean }) =>
  render(
    <LockedActionButton lock="blob-exports" {...props}>
      Configure
    </LockedActionButton>,
  );

describe("LockedActionButton", () => {
  beforeEach(() => {
    lock.state = { kind: "open" };
  });

  it("keeps a role lock when the action is always open on the plan", () => {
    lock.state = { kind: "role" };
    renderButton({ hasAccess: false, isAlwaysOpen: true });
    expect(screen.getByRole("button", { name: /Configure/ })).toBeDisabled();
  });

  it("opens a plan lock when the action is always open", () => {
    lock.state = {
      kind: "plan",
      liftingPlan: "cloud:team",
      via: "upgrade",
    };
    renderButton({ hasAccess: true, isAlwaysOpen: true });
    expect(screen.getByRole("button", { name: /Configure/ })).toBeEnabled();
  });
});
