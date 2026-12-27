import { formatTime } from "@/date";
import { CirclePlus } from "lucide-react";
import { Item } from "../types/item";
import { Button } from "./ui/button";

type ReadOnlyEntryProps = {
  item: Item;
  addEntry: (content: string) => void;
  startEditing: () => void;
};

export function ReadOnlyEntry(props: ReadOnlyEntryProps) {
  return (
    <div className="flex items-center pr-2 hover:bg-muted/50">
      <button
        className="flex min-h-12 min-w-0 flex-1 items-baseline gap-2 py-3 pl-4 text-left md:min-h-10 md:py-2"
        onClick={props.startEditing}
      >
        <span className="w-20 shrink-0 text-base tabular-nums text-muted-foreground md:text-sm">
          {formatTime(props.item.created)}
        </span>
        <span className="min-w-0 break-words text-lg leading-6 md:text-sm">
          {props.item.content}
        </span>
      </button>
      <Button
        variant="ghost"
        size="icon"
        className="h-11 w-11 shrink-0 md:h-9 md:w-9"
        aria-label={`Add ${props.item.content} again`}
        onClick={() => props.addEntry(props.item.content)}
      >
        <CirclePlus />
      </Button>
    </div>
  );
}
