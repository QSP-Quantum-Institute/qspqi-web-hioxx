import { useEffect, useSyncExternalStore } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { AppRoutes } from "../common/enums";
import { canAccessSummary } from "../features/calculations/core/guards";
import { useHioxxSessionStore } from "../stores/hioxxSessionStore";
import { routeFromSessionPhase } from "./sessionBootstrap";

function subscribeSessionHydration(onStoreChange: () => void) {
  return useHioxxSessionStore.persist.onFinishHydration(onStoreChange);
}

function getSessionHydrationSnapshot() {
  return useHioxxSessionStore.persist.hasHydrated();
}

export function SessionBootstrap() {
  const navigate = useNavigate();
  const location = useLocation();
  const hydrated = useSyncExternalStore(
    subscribeSessionHydration,
    getSessionHydrationSnapshot,
    () => false
  );
  const phase = useHioxxSessionStore((state) => state.phase);
  const selectedCalculation = useHioxxSessionStore(
    (state) => state.selectedCalculation
  );
  const profile = useHioxxSessionStore((state) => state.profile);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const atHome = location.pathname === AppRoutes.HOME;
    if (!atHome) {
      return;
    }

    const target = routeFromSessionPhase({
      phase,
      selectedCalculation,
      profileComplete: canAccessSummary(profile),
    });

    if (target) {
      navigate(target, { replace: true });
    }
  }, [hydrated, location.pathname, navigate, phase, profile, selectedCalculation]);

  if (!hydrated) {
    return <div className="h-full min-h-0 bg-paper" />;
  }

  return <Outlet />;
}
