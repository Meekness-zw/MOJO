"use client";

import { useEffect, useRef, type ReactNode, type KeyboardEventHandler } from "react";
import { X } from "lucide-react";

export default function Dialog({ id, label, close, children, onKeyDown }: {
  id: string;
  label: string;
  close: () => void;
  children: ReactNode;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog id={id} aria-label={label} ref={ref} onCancel={close} onKeyDown={onKeyDown}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right ||
            event.clientY < box.top || event.clientY > box.bottom) close();
      }}>
      <button className="round close" type="button" aria-label={`Close ${label}`} onClick={close}>
        <X aria-hidden="true" />
      </button>
      {children}
    </dialog>
  );
}
