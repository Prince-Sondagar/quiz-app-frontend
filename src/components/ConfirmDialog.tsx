import React from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";

type ConfirmDialogProps = {
    open: boolean,
    setOpen: React.Dispatch<React.SetStateAction<boolean>>,
    title: string;
    description: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const ConfirmDialog = ({ open, setOpen, title, description, onConfirm, onCancel }: ConfirmDialogProps) => {

    return (

        <Dialog open={open} onOpenChange={setOpen} >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                       {title}
                    </DialogTitle>
                </DialogHeader>

                <DialogDescription>
                    {description}
                </DialogDescription>

                <DialogFooter>
                    <Button variant="outline" onClick={onCancel}>Cancel</Button>
                    <Button onClick={onConfirm}>Confirm</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default React.memo(ConfirmDialog);