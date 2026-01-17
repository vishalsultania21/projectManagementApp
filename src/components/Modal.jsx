import { useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";
import Button from "./Button";
export default function Modal({ children, ref, buttonCaption }) {
  const modalRef = useRef();
  useImperativeHandle(ref, () => {
    return {
      open: () => {
        modalRef.current.showModal();
      },
    };
  });
  return createPortal(
    <dialog ref={modalRef}>
      {children}
      <form method="dialog">
        <Button>{buttonCaption}</Button>
      </form>
    </dialog>,
    document.getElementById("modal-root"),
  );
}
