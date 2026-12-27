import { Item } from "../types/item";
import { DeleteEntry } from "./DeleteEntry";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import moment, { Moment } from "moment";
import { momentToDatePicker } from "@/lib/utils";

type EditingEntryProps = {
  item: Item;
  newContent: string;
  setNewContent: (newContent: string) => void;
  newDate: Moment;
  setNewDate: (newDate: Moment) => void;
  cancelEditing: () => void;
  finishEditing: () => void;
  deleteFn: (id: string) => void;
};

export function EditingEntry(props: EditingEntryProps) {
  return (
    <form
      className="flex flex-col gap-3 border-l-2 border-sky-400 p-4"
      onSubmit={(e) => {
        e.preventDefault();
        props.finishEditing();
      }}
    >
      <Input
        type="text"
        aria-label="Description"
        value={props.newContent}
        onChange={(e) => props.setNewContent(e.target.value)}
      />
      <Input
        // iOS gives date inputs an intrinsic width that overflows the row
        className="min-w-0 appearance-none"
        type="datetime-local"
        aria-label="Date and time"
        value={momentToDatePicker(props.newDate)}
        onChange={(e) => props.setNewDate(moment(e.currentTarget.value))}
      />
      <div className="flex gap-2">
        <DeleteEntry item={props.item} deleteFn={props.deleteFn} />
        <Button
          type="button"
          variant="outline"
          className="ml-auto text-base md:text-sm"
          onClick={props.cancelEditing}
        >
          Cancel
        </Button>
        <Button className="text-base md:text-sm">Save</Button>
      </div>
    </form>
  );
}
