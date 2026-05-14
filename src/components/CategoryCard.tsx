import { useState } from "react";
import { Category, Task, todayKey, uid } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Plus, Trash2, Flame } from "lucide-react";

type Props = {
  category: Category;
  onChange: (c: Category) => void;
  onDelete: () => void;
  onComplete: (gainedPoints: number) => void;
};

export function CategoryCard({ category, onChange, onDelete, onComplete }: Props) {
  const [newTask, setNewTask] = useState("");
  const [points, setPoints] = useState(5);
  const today = todayKey();

  const completedToday = category.tasks.filter((t) => t.completedDates.includes(today)).length;
  const progress = category.tasks.length ? (completedToday / category.tasks.length) * 100 : 0;

  const addTask = () => {
    if (newTask.trim().length < 1) return;
    const task: Task = { id: uid(), title: newTask.trim(), points, completedDates: [] };
    onChange({ ...category, tasks: [...category.tasks, task] });
    setNewTask("");
    setPoints(5);
  };

  const toggle = (task: Task) => {
    const has = task.completedDates.includes(today);
    const updated: Task = {
      ...task,
      completedDates: has
        ? task.completedDates.filter((d) => d !== today)
        : [...task.completedDates, today],
    };
    onChange({
      ...category,
      tasks: category.tasks.map((t) => (t.id === task.id ? updated : t)),
    });
    if (!has) onComplete(task.points);
    else onComplete(-task.points);
  };

  const removeTask = (id: string) =>
    onChange({ ...category, tasks: category.tasks.filter((t) => t.id !== id) });

  return (
    <div className="card-elevated relative overflow-hidden rounded-2xl border border-border bg-card/70 p-6 backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-forest to-secondary text-2xl">
            {category.emoji}
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold">{category.name}</h3>
            <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
              <Flame className="size-3 text-mint" />
              {completedToday}/{category.tasks.length} today
            </div>
          </div>
        </div>
        <button
          onClick={onDelete}
          className="rounded-lg p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
          aria-label="Delete category"
        >
          <Trash2 className="size-4" />
        </button>
      </div>

      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full bg-gradient-to-r from-mint to-mint-bright transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <ul className="mt-5 space-y-2">
        {category.tasks.map((t) => {
          const done = t.completedDates.includes(today);
          return (
            <li
              key={t.id}
              className={`group flex items-center gap-3 rounded-xl border px-3 py-2.5 transition ${
                done ? "border-mint/40 bg-mint/5" : "border-border bg-background/40 hover:border-mint/30"
              }`}
            >
              <button
                onClick={() => toggle(t)}
                className={`flex size-7 shrink-0 items-center justify-center rounded-lg border transition ${
                  done
                    ? "border-mint bg-gradient-to-br from-mint to-mint-bright text-primary-foreground"
                    : "border-border hover:border-mint"
                }`}
              >
                {done && <Check className="size-4" strokeWidth={3} />}
              </button>
              <span className={`flex-1 text-sm ${done ? "text-muted-foreground line-through" : ""}`}>
                {t.title}
              </span>
              <span className="rounded-md bg-secondary px-2 py-0.5 font-display text-xs font-semibold text-mint">
                +{t.points}
              </span>
              <button
                onClick={() => removeTask(t.id)}
                className="opacity-0 transition group-hover:opacity-100"
                aria-label="Remove task"
              >
                <Trash2 className="size-3.5 text-muted-foreground hover:text-destructive" />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex items-center gap-2">
        <Input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Add a daily quest…"
          className="border-border bg-background/60"
        />
        <select
          value={points}
          onChange={(e) => setPoints(Number(e.target.value))}
          className="h-9 rounded-md border border-border bg-background/60 px-2 text-sm"
          aria-label="Points"
        >
          {[1, 2, 3, 5, 8, 10].map((p) => (
            <option key={p} value={p}>
              +{p} pts
            </option>
          ))}
        </select>
        <Button
          onClick={addTask}
          size="icon"
          className="bg-gradient-to-br from-mint to-mint-bright text-primary-foreground hover:opacity-90"
        >
          <Plus className="size-4" />
        </Button>
      </div>
    </div>
  );
}
