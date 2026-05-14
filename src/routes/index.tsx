import { createFileRoute } from "@tanstack/react-router";
import { useAppState } from "@/lib/storage";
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

  if (!hydrated) return <div className="min-h-screen" />;

  if (!state.goal) {
    return <GoalSetup onSave={(goal) => setState((s) => ({ ...s, goal }))} />;
  }

  return <Dashboard state={state} setState={setState} />;
}
