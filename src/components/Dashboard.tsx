import { AppState, Category, levelInfo, todayKey, uid } from "@/lib/storage";
import { ProgressRing } from "./ProgressRing";
import { CategoryCard } from "./CategoryCard";
import { AddCategoryDialog } from "./AddCategoryDialog";
import { Pencil, Trophy, Target, Calendar } from "lucide-react";
import { useState } from "react";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

type Props = {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
};

export function Dashboard({ state, setState }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(state.goal);

  const today = todayKey();
  const allTasks = state.categories.flatMap((c) => c.tasks);
  const doneToday = allTasks.filter((t) => t.completedDates.includes(today)).length;
  const dayPercent = allTasks.length ? Math.round((doneToday / allTasks.length) * 100) : 0;

  const { level, percent } = levelInfo(state.totalPoints);

  const updateCategory = (c: Category) =>
    setState((s) => ({ ...s, categories: s.categories.map((x) => (x.id === c.id ? c : x)) }));

  const deleteCategory = (id: string) =>
    setState((s) => ({ ...s, categories: s.categories.filter((c) => c.id !== id) }));

  const addCategory = (name: string, emoji: string) =>
    setState((s) => ({
      ...s,
      categories: [...s.categories, { id: uid(), name, emoji, tasks: [] }],
    }));

  const onComplete = (delta: number) =>
    setState((s) => ({ ...s, totalPoints: Math.max(0, s.totalPoints + delta) }));

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      {/* Header */}
      <header className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs uppercase tracking-widest text-mint backdrop-blur">
            <Target className="size-3" /> Your dream
          </div>

          {editing ? (
            <div className="mt-4 max-w-2xl">
              <Textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={3}
                className="border-border bg-card/60 text-xl"
              />
              <div className="mt-3 flex gap-2">
                <Button
                  onClick={() => {
                    setState((s) => ({ ...s, goal: draft.trim() || s.goal }));
                    setEditing(false);
                  }}
                  className="bg-gradient-to-br from-mint to-mint-bright text-primary-foreground"
                >
                  Save
                </Button>
                <Button variant="ghost" onClick={() => { setDraft(state.goal); setEditing(false); }}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="group mt-4 flex max-w-2xl items-start gap-3 text-left"
            >
              <h1 className="font-display text-3xl font-bold leading-tight md:text-5xl">
                <span className="text-gradient-mint">{state.goal}</span>
              </h1>
              <Pencil className="mt-3 size-5 shrink-0 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-6">
          <ProgressRing percent={percent} label={`L${level}`} sublabel={`${state.totalPoints} pts`} />
          <div className="flex flex-col gap-3">
            <Stat icon={<Calendar className="size-4" />} label="Today" value={`${dayPercent}%`} sub={`${doneToday}/${allTasks.length} tasks`} />
            <Stat icon={<Trophy className="size-4" />} label="To next level" value={`${100 - percent}`} sub="points" />
          </div>
        </div>
      </header>

      {/* Categories */}
      <section className="mt-12">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-semibold">Categories</h2>
          <span className="text-sm text-muted-foreground">{state.categories.length} active</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {state.categories.map((c) => (
            <CategoryCard
              key={c.id}
              category={c}
              onChange={updateCategory}
              onDelete={() => deleteCategory(c.id)}
              onComplete={onComplete}
            />
          ))}
          <AddCategoryDialog onAdd={addCategory} />
        </div>
      </section>
    </div>
  );
}

function Stat({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return (
    <div className="card-elevated rounded-xl border border-border bg-card/60 px-4 py-3 backdrop-blur">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
        {icon} {label}
      </div>
      <div className="mt-1 font-display text-2xl font-bold text-gradient-mint">{value}</div>
      <div className="text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}
