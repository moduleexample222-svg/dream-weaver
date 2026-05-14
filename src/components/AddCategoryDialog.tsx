import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

const EMOJIS = ["🎯", "💪", "📚", "🧠", "🎨", "💼", "🧘", "💰", "🏃", "🌱", "🔥", "🎵"];

export function AddCategoryDialog({ onAdd }: { onAdd: (name: string, emoji: string) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState(EMOJIS[0]);

  const submit = () => {
    if (!name.trim()) return;
    onAdd(name.trim(), emoji);
    setName("");
    setEmoji(EMOJIS[0]);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="card-elevated flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-card/30 p-6 text-muted-foreground transition hover:border-mint hover:bg-card/60 hover:text-mint">
          <div className="flex size-12 items-center justify-center rounded-xl bg-secondary">
            <Plus className="size-6" />
          </div>
          <span className="font-display text-base font-semibold">New category</span>
        </button>
      </DialogTrigger>
      <DialogContent className="border-border bg-card">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Create a category</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">Name</label>
            <Input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder="e.g. Health, Learning, Career"
            />
          </div>
          <div>
            <label className="mb-2 block text-xs uppercase tracking-widest text-muted-foreground">Icon</label>
            <div className="grid grid-cols-6 gap-2">
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  onClick={() => setEmoji(e)}
                  className={`flex size-12 items-center justify-center rounded-xl border text-2xl transition ${
                    emoji === e ? "border-mint bg-mint/10 glow-mint" : "border-border bg-background/40 hover:border-mint/40"
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>
          <Button
            onClick={submit}
            disabled={!name.trim()}
            className="w-full bg-gradient-to-br from-mint to-mint-bright text-primary-foreground hover:opacity-90"
          >
            Create category
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
