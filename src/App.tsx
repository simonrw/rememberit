import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { EntryList } from "./components/EntryList";
import QuickAdds from "./components/QuickAdds";
import { newDate } from "./date";
import { Item } from "./types/item";
import { ImportDialogue } from "./components/ImportDialogue";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import moment, { Moment } from "moment";
import { toast } from "sonner";
import { CirclePlus } from "lucide-react";
import { AppMenu } from "./components/AppMenu";

const STORAGE_ITEM_KEY = "entries";

type SerialisedItem = {
  id: string;
  content: string;
  created: string;
};

const deserialise = (serialized: string): Item[] => {
  return JSON.parse(serialized).map((item: SerialisedItem) => {
    return {
      id: item.id,
      content: item.content,
      created: moment(item.created),
    };
  });
};

const fetchState = (): Item[] => {
  const serialized = localStorage.getItem(STORAGE_ITEM_KEY);
  return serialized === null ? [] : deserialise(serialized);
};

const persistState = (updatedItems: Item[]) => {
  const serialized = JSON.stringify(updatedItems);
  localStorage.setItem(STORAGE_ITEM_KEY, serialized);
};

function App() {
  const [items, setItems] = useState(fetchState());
  const [newText, setNewText] = useState("");
  const [importing, setImporting] = useState(false);

  const resetItems = () => {
    setItems([]);
    persistState([]);
    toast.info("Items reset");
  };

  const addItem = (content: string): void => {
    if (!content) {
      toast.error("No description added");
      return;
    }

    const newItem: Item = {
      content: content.trim(),
      id: uuidv4(),
      created: newDate(),
    };
    setItems((oldItems) => {
      const newItems = [...oldItems, newItem];
      persistState(newItems);
      return newItems;
    });
    toast("Item added");
  };

  const deleteItem = (id: string): void => {
    setItems((oldItems) => {
      const newItems = oldItems.filter((i) => i.id !== id);
      persistState(newItems);
      return newItems;
    });
    toast.info("Item deleted");
  };

  const updateItem = (id: string, content: string, created: Moment): void => {
    setItems((oldItems) => {
      const newItems = oldItems.map((item) => {
        if (item.id === id) {
          return { id, content, created };
        } else {
          return item;
        }
      });
      persistState(newItems);
      return newItems;
    });
    toast("Item updated");
  };

  const importState = (serialized: string) => {
    const state = deserialise(serialized);
    setItems(state);
    persistState(state);
    setImporting(false);
    toast("Imported state");
  };

  const exportState = async (): Promise<void> => {
    const entriesText = localStorage.getItem("entries") || "[]";
    const type = "text/plain";
    const blob = new Blob([entriesText], { type });
    const data = [new ClipboardItem({ [type]: blob })];
    await navigator.clipboard.write(data);
    toast("Copied items to clipboard");
  };

  if (importing) {
    return (
      <ImportDialogue
        cancelImport={() => setImporting(false)}
        importState={importState}
      />
    );
  }

  return (
    <div className="flex h-dvh flex-col pt-[env(safe-area-inset-top)] text-lg md:text-base">
      <header className="flex items-center justify-between py-2 pl-4 pr-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-2xl">
          RememberIt
        </h1>
        <AppMenu
          exportItems={exportState}
          importItems={() => setImporting(true)}
          resetItems={resetItems}
        />
      </header>

      {/* Docked at the bottom on phones to be within thumb reach */}
      <div className="order-last flex flex-col gap-3 border-t px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:order-none md:border-t-0">
        <QuickAdds entries={items} addEntry={addItem} />

        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            addItem(newText);
            setNewText("");
          }}
        >
          <Input
            className="h-11 md:h-10"
            placeholder="What to remember?"
            type="text"
            id="entry-input"
            value={newText}
            autoFocus={true}
            onChange={(e) => {
              setNewText(e.target.value);
            }}
          ></Input>
          <Button className="h-11 md:h-10" aria-label="Add">
            <CirclePlus />
          </Button>
        </form>
      </div>

      <EntryList
        items={items}
        addEntry={addItem}
        deleteFn={deleteItem}
        updateFn={updateItem}
      />
    </div>
  );
}

export default App;
