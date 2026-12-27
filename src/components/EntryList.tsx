import { Moment } from "moment";
import { formatDay } from "@/date";
import { Item } from "../types/item";
import { Entry } from "./Entry";

export interface EntryListProps {
  items: Item[];
  addEntry: (content: string) => void;
  deleteFn: (id: string) => void;
  updateFn: (id: string, content: string, created: Moment) => void;
}

export function EntryList(props: EntryListProps) {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto pb-[env(safe-area-inset-bottom)]">
      {groupByDay(props.items).map(({ day, items }) => (
        <section key={day}>
          <h2 className="sticky top-0 bg-muted px-4 py-2 text-sm font-semibold text-muted-foreground">
            {day}
          </h2>
          <ul className="divide-y">
            {items.map((item) => (
              <li key={item.id}>
                <Entry
                  item={item}
                  addEntry={props.addEntry}
                  deleteFn={props.deleteFn}
                  updateFn={props.updateFn}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

type DayGroup = {
  day: string;
  items: Item[];
};

/** Groups items by the day they were created, newest first. */
const groupByDay = (items: Item[]): DayGroup[] => {
  const sorted = [...items].sort(
    (a, b) => b.created.valueOf() - a.created.valueOf(),
  );

  const groups: DayGroup[] = [];
  for (const item of sorted) {
    const day = formatDay(item.created);
    const current = groups[groups.length - 1];

    if (current?.day === day) {
      current.items.push(item);
    } else {
      groups.push({ day, items: [item] });
    }
  }

  return groups;
};
