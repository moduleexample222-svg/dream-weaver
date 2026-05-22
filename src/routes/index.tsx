import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAppState } from "@/lib/storage";
import { loadUserXP } from "@/lib/profile";
import { supabase } from "@/lib/supabase";
import { GoalSetup } from "@/components/GoalSetup";
import { Dashboard } from "@/components/Dashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ascend — Level up your dream goal" },
      { name: "description", content: "Define your dream, break it into daily quests, earn points and reach 100%." },
      { property: "og:title", content: "Ascend — Level up your dream goal" },
      { property: "og:description", content: "Gamified productivity. Define your dream, build daily quests, level up." },
    ],
  }),
  component: Index,
});

function Index() {
  const [state, setState, hydrated] = useAppState();

  useEffect(() => {
    if (!hydrated) return;

    let cancelled = false;

    const syncCloudXP = async () => {
      const profile = await loadUserXP();

      if (!profile || cancelled) return;

      setState((current) => ({ ...current, totalPoints: profile.xp }));
    };

    syncCloudXP();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      syncCloudXP();
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [hydrated, setState]);

  if (!hydrated) return <div className="min-h-screen" />;

  if (!state.goal) {
    return (
      <GoalSetup
        initialGoal={state.draftGoal || state.goal}
        onDraftChange={(goal) => {
          setState((s) => ({ ...s, draftGoal: goal }));
        }}
        onSave={(goal) => {
          setState((s) => ({ ...s, goal, draftGoal: goal }));
          // navigate to the welcome page
          window.location.href = "/welcome";
        }}
        onContinue={(goal) => {
          const nextGoal = goal || state.draftGoal || "Hero's Journey";
          setState((s) => ({ ...s, goal: nextGoal, draftGoal: nextGoal }));
          window.location.href = "/";
        }}
      />
    );
  }

  return <Dashboard state={state} setState={setState} />;
}
