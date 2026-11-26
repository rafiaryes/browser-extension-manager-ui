import { Dialog } from "primereact/dialog"
import { Button } from "primereact/button"

interface ConfirmModalProps {
    open: boolean
    title: string
    message: string
    confirmLabel: string
    onConfirm: () => void
    onCancel: () => void
}

export function ConfirmModal({ open, title, message, confirmLabel, onConfirm, onCancel }: ConfirmModalProps) {
    const headerContent = (
        <div className="flex items-center gap-3">
            <i className="pi pi-exclamation-triangle text-xl text-red-400" aria-hidden="true" />
            <span>{title}</span>
        </div>
    )

    const footerContent = (
        <div className="flex items-center justify-end gap-3">
            <Button type="button" label="Cancel" outlined severity="secondary" onClick={onCancel} />
            <Button type="button" label={confirmLabel} severity="danger" onClick={onConfirm} />
        </div>
    )

    return (
        <Dialog
            visible={open}
            onHide={onCancel}
            header={headerContent}
            footer={footerContent}
            modal
            dismissableMask
            draggable={false}
            className="w-full max-w-md mx-4">
            <p className="m-0">
                {message}
            </p>
        </Dialog>
    )
}