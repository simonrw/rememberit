import { useState } from "react";
import { Download, Ellipsis, Trash2, Upload } from "lucide-react";
import { ResetItems } from "./ResetItems";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

type AppMenuProps = {
  exportItems: () => void;
  importItems: () => void;
  resetItems: () => void;
};

const THEMES = ["light", "dark", "system"] as const;

const itemClass = "gap-3 py-2.5 text-base md:py-1.5 md:text-sm";

export function AppMenu(props: AppMenuProps) {
  const { theme, setTheme } = useTheme();
  const [resetting, setResetting] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Menu">
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-56">
          <DropdownMenuItem className={itemClass} onSelect={props.exportItems}>
            <Download className="h-5 w-5" />
            Export to clipboard
          </DropdownMenuItem>
          <DropdownMenuItem className={itemClass} onSelect={props.importItems}>
            <Upload className="h-5 w-5" />
            Import
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuLabel>Theme</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={theme}>
            {THEMES.map((name) => (
              <DropdownMenuRadioItem
                key={name}
                value={name}
                className="py-2.5 text-base capitalize md:py-1.5 md:text-sm"
                onSelect={() => setTheme(name)}
              >
                {name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            className={`${itemClass} text-red-600 focus:text-red-600 dark:text-red-400 dark:focus:text-red-400`}
            onSelect={() => setResetting(true)}
          >
            <Trash2 className="h-5 w-5" />
            Delete all entries
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem asChild className="text-xs text-muted-foreground">
            <a href="https://www.flaticon.com/free-icons/remember">
              Remember icons created by Freepik - Flaticon
            </a>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ResetItems
        open={resetting}
        setOpen={setResetting}
        resetItems={props.resetItems}
      />
    </>
  );
}
