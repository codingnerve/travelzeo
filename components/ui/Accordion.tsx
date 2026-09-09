import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

export type AccordionItem = {
  question: string;
  answer: string;
};

/**
 * FAQ accordion built on native <details>/<summary>, so it works without
 * JavaScript, is keyboard accessible by default and stays a Server Component.
 */
export function Accordion({
  items,
  name,
  className,
}: {
  items: AccordionItem[];
  /** Shared name makes the group behave as single-open. */
  name?: string;
  className?: string;
}) {
  return (
    <div className={cn("divide-y divide-border rounded-card border border-border bg-surface", className)}>
      {items.map((item) => (
        <details key={item.question} name={name} className="group px-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-base font-semibold text-primary [&::-webkit-details-marker]:hidden">
            {item.question}
            <Icon
              name="chevronDown"
              className="shrink-0 text-muted transition-transform duration-200 group-open:-rotate-180"
            />
          </summary>
          <p className="pb-5 pr-8 text-sm leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
