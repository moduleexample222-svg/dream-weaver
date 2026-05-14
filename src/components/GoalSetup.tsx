import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles } from "lucide-react";

export function GoalSetup({ onSave }: { onSave: (goal: string) => void }) {
  const [val, setVal] = useState("");

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
      <div className="mb-2 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs uppercase tracking-widest text-mint backdrop-blur">
        <Sparkles className="size-3" /> Step 01 — Define
      </div>
      <h1 className="mt-4 font-display text-5xl font-bold leading-tight md:text-6xl">
        What's your <span className="text-gradient-mint">dream goal</span>?
      </h1>
      <p className="mt-4 text-base text-muted-foreground md:text-lg">
        Write it boldly. The more specific, the more powerful. You'll break it into categories and daily quests next.
      </p>

      <Textarea
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="e.g. Become a fluent Japanese speaker and move to Tokyo by next year"
        rows={5}
        className="mt-8 resize-none border-border bg-card/60 p-5 text-lg backdrop-blur focus-visible:ring-mint"
      />

      <div className="mt-6 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Stored locally on this device</span>
        <Button
          size="lg"
          disabled={val.trim().length < 4}
          onClick={() => onSave(val.trim())}
          className="bg-gradient-to-br from-mint to-mint-bright font-semibold text-primary-foreground hover:opacity-90 glow-mint"
        >
          Begin the climb →
        </Button>
      </div>
    </div>
  );
}
