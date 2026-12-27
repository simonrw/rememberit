import { useState } from "react";
import { EditingEntry } from "./EditingEntry";
import { Item } from "../types/item";
import { ReadOnlyEntry } from "./ReadOnlyEntry";
import { Moment } from "moment";

export interface EntryProps {
  item: Item;
  addEntry: (content: string) => void;
  deleteFn: (id: string) => void;
  updateFn: (id: string, content: string, created: Moment) => void;
}

export function Entry(props: EntryProps) {
  const [editing, setEditing] = useState(false);
  const [newContent, setNewContent] = useState(props.item.content);
  const [newDate, setNewDate] = useState(props.item.created);

  const cancelEditing = () => {
    setNewContent(props.item.content);
    setNewDate(props.item.created);
    setEditing(false);
  };

  const finishEditing = () => {
    props.updateFn(props.item.id, newContent, newDate);
    setEditing(false);
  };

  return editing ? (
    <EditingEntry
      item={props.item}
      newContent={newContent}
      setNewContent={setNewContent}
      newDate={newDate}
      setNewDate={setNewDate}
      cancelEditing={cancelEditing}
      finishEditing={finishEditing}
      deleteFn={props.deleteFn}
    />
  ) : (
    <ReadOnlyEntry
      item={props.item}
      addEntry={props.addEntry}
      startEditing={() => setEditing(true)}
    />
  );
}
