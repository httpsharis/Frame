type Status = "plan_to_watch" | "watching" | "watched" | "dropped";

export function StatusBadge({ status }: { status: Status }) {
  const styles = {
    "watching": "bg-steel/15 text-steel",
    "watched": "bg-marquee-gold/15 text-marquee-gold",
    "plan_to_watch": "bg-smoke/15 text-smoke",
    "dropped": "bg-smoke/15 text-smoke",
  };

  return (
    <span className={`inline-flex w-fit items-center rounded-full px-2 py-0.5 text-[11px] font-medium lowercase tracking-wide ${styles[status]}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}