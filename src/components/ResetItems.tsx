import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

type ResetItemsProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  resetItems: () => void;
};

export const ResetItems = (props: ResetItemsProps) => {
  return (
    <AlertDialog open={props.open} onOpenChange={props.setOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-2xl md:text-lg">
            Delete all entries?
          </AlertDialogTitle>
          <AlertDialogDescription className="md:text-md text-lg">
            This action cannot be undone. This will permanently delete all of
            your entries.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="md:text-md text-lg">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            className="md:text-md text-lg"
            onClick={props.resetItems}
          >
            Delete all
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
