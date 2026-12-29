"use client";

import { animate, motion, PanInfo, useDragControls, useMotionValue, useTransform } from "framer-motion";
import { ReactNode, useCallback, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useCalm } from "../lib/preferences";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: ReactNode;
}

/** A bottom sheet that can be caught, dragged and flicked away at any moment. */
export default function Sheet({ open, onClose, title, closeLabel, children }: Props) {
  const calm = useCalm();
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const controls = useDragControls();
  const y = useMotionValue(1000);
  const height = useRef(1000);
  const lastMove = useRef(0);
  const scrim = useTransform(() => Math.max(0, 1 - y.get() / height.current));

  const settle = useCallback(
    (target: number, velocity = 0, done?: () => void) => {
      y.stop();
      if (calm) {
        y.set(target);
        done?.();
        return;
      }
      animate(y, target, {
        type: "spring",
        bounce: velocity ? 0.15 : 0,
        duration: 0.4,
        velocity,
        onComplete: done,
      });
    },
    [calm, y],
  );

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open) {
      if (!element.open) {
        element.showModal();
        height.current = (panel.current?.offsetHeight ?? 800) + 40;
        y.set(height.current);
      }
      document.documentElement.style.overflow = "hidden";
      settle(0);
    } else if (element.open) {
      document.documentElement.style.overflow = "";
      settle(height.current, 0, () => element.close());
    }
  }, [open, settle, y]);

  useEffect(
    () => () => {
      document.documentElement.style.overflow = "";
    },
    [],
  );

  const drop = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // A pause before letting go means the gesture has no speed left.
    const velocity = event.timeStamp - lastMove.current > 80 ? 0 : info.velocity.y;
    const landing = y.get() + ((velocity / 1000) * 0.998) / 0.002;
    if (landing > height.current / 2) onClose();
    else settle(0, velocity);
  };

  return (
    <dialog
      ref={dialog}
      className="sheet-dialog"
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <motion.div className="scrim" style={{ opacity: scrim }} onClick={onClose} />
      <motion.div
        ref={panel}
        className="sheet"
        style={{ y }}
        drag="y"
        dragControls={controls}
        dragListener={false}
        dragMomentum={false}
        dragConstraints={{ top: 0 }}
        dragElastic={{ top: 0.12, bottom: 0 }}
        onDrag={(event) => {
          lastMove.current = event.timeStamp;
        }}
        onDragEnd={drop}
      >
        <div className="sheet-head" onPointerDown={(event) => controls.start(event)}>
          <span className="grip" aria-hidden="true" />
          <h2>{title}</h2>
          <button type="button" className="round" aria-label={closeLabel} onPointerDown={(event) => event.stopPropagation()} onClick={onClose}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="sheet-body">{children}</div>
      </motion.div>
    </dialog>
  );
}
