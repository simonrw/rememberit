import { Button } from "./ui/button";

export type QuickAddProps = {
  content: string;
  addEntry: (content: string) => void;
};

export default function QuickAdd(props: QuickAddProps) {
  return (
    <Button
      variant="secondary"
      className="shrink-0 rounded-full text-base md:h-7 md:px-3 md:text-xs"
      onClick={() => props.addEntry(props.content)}
    >
      {props.content}
    </Button>
  );
}
