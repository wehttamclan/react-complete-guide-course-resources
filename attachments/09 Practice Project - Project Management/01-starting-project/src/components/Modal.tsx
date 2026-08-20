import { forwardRef, PropsWithChildren, useImperativeHandle, useRef } from "react"
import { createPortal } from "react-dom";
import Button from "./Button.js";

type ModalRef = {
  open: () => void;
  close: () => void;
};

type ModalProps = {};

const Modal = forwardRef<ModalRef, PropsWithChildren<ModalProps>>(function Modal(props, ref) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialogRef.current?.showModal();
      },
      close() {
        dialogRef.current?.close();
      }
    }
  })

  const root = document.getElementById('modal-root');
  if (!root) {
    return null;
  }

  return createPortal(<dialog id="message-dialog" ref={dialogRef} className="backdrop:bg-stone-900/90 p-4 rounded-md shadow-md">
    {props.children}
    <form method="dialog" className="mt-4 text-right">
      <Button onClick={() => dialogRef.current?.close()}>OKAY</Button>
    </form>
  </dialog>, root);
})

export default Modal;