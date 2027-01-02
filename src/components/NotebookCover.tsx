import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SEEN = "btv-cover-opened";
const NAME = "btv-notebook-name";

/** Storage can be blocked; the page must still open. */
const read = (store: "localStorage" | "sessionStorage", key: string) => {
  try {
    return window[store].getItem(key);
  } catch {
    return null;
  }
};
const write = (store: "localStorage" | "sessionStorage", key: string, value: string) => {
  try {
    window[store].setItem(key, value);
  } catch {
    /* nothing to remember it with */
  }
};

export const notebookName = () => read("localStorage", NAME) ?? "";

/**
 * The closed notebook a visitor meets first. They may write their name on the sticker, then the cover
 * turns over. Shown once a visit, opens by itself if left alone, and never with reduced motion.
 * The name stays in this browser.
 */
export function NotebookCover({ onName }: { onName: (name: string) => void }) {
  const still = useReducedMotion();
  const [open, setOpen] = useState(() => !window.location.hash && !read("sessionStorage", SEEN));
  const [name, setName] = useState(notebookName);
  const [touched, setTouched] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const shown = open && !still;

  const turn = () => {
    const clean = name.trim();
    write("localStorage", NAME, clean);
    write("sessionStorage", SEEN, "1");
    onName(clean);
    setOpen(false);
  };

  useEffect(() => {
    if (!shown) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    button.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = before;
    };
  }, [shown]);

  useEffect(() => {
    if (!shown || touched) return;
    const id = setTimeout(turn, 5000);
    return () => clearTimeout(id);
  });

  if (still) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div key="cover" role="dialog" aria-modal="true" aria-label="Open the notebook"
          className="fixed inset-0 z-[100] [perspective:2200px]" exit={{ opacity: 1, transition: { duration: 1.15 } }}
          onKeyDown={(e) => e.key === "Escape" && turn()}>
          <motion.div
            className="flex h-full w-full origin-left items-center justify-center bg-[#1c2c63] px-6 shadow-[20px_0_60px_rgb(0_0_0/0.4)] [backface-visibility:hidden] [background-image:radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:7px_7px]"
            initial={{ rotateY: 0 }}
            exit={{ rotateY: -105, transition: { duration: 1.1, ease: [0.65, 0, 0.35, 1] } }}>
            {/* The cloth spine. */}
            <span aria-hidden className="absolute inset-y-0 left-0 w-5 bg-[#c8333f] sm:w-9" />

            <form onSubmit={(e) => { e.preventDefault(); turn(); }}
              className="w-full max-w-md -rotate-1 rounded-2xl bg-[#ffe873] p-2.5 text-[#16234a] shadow-[0_24px_60px_rgb(0_0_0/0.35)]">
              <div className="rounded-xl border-2 border-[#16234a]/70 bg-white p-6 sm:p-8">
                <p className="text-center text-2xl font-extrabold tracking-tight">Btechverse</p>
                <label className="mt-6 block text-sm font-semibold text-[#4a5578]">
                  Name
                  <input value={name} maxLength={18} autoComplete="off" placeholder="write your name"
                    onFocus={() => name && setTouched(true)}
                    onChange={(e) => { setName(e.target.value); setTouched(true); }}
                    onPointerDown={() => setTouched(true)}
                    className="mt-1 w-full border-0 border-b-2 border-[#16234a]/40 bg-transparent pb-1 font-hand text-4xl text-[#1d55c4] outline-none placeholder:text-[#16234a]/25 focus:border-[#1d55c4]" />
                </label>
                <p className="mt-4 flex items-end gap-3 text-sm font-semibold text-[#4a5578]">
                  Subject
                  <span className="flex-1 border-b-2 border-[#16234a]/40 pb-0.5 font-hand text-3xl font-bold text-[#16234a]">Placement</span>
                </p>
                <button ref={button} type="submit" className="mt-7 w-full rounded-[3px] border-[1.5px] border-[#16234a] bg-[#1d55c4] py-3.5 text-base font-semibold text-white shadow-[4px_4px_0_#16234a] active:translate-x-1 active:translate-y-1 active:shadow-none">
                  Open my notebook
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
