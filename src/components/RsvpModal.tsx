import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type FormEvent } from "react";
import { CloseIcon, HeartIcon } from "@/components/Ornament";
import { EVENT } from "@/data/event";
import { cn } from "@/utils/cn";

interface RsvpModalProps {
  open: boolean;
  onClose: () => void;
}

interface RsvpForm {
  name: string;
  attending: "yes" | "no";
  guests: string;
  message: string;
}

const STORAGE_KEY = "first-anniversary-rsvp";

const emptyForm: RsvpForm = { name: "", attending: "yes", guests: "2", message: "" };

export function RsvpModal({ open, onClose }: RsvpModalProps) {
  const [form, setForm] = useState<RsvpForm>(emptyForm);
  const [sent, setSent] = useState<RsvpForm | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setSent(JSON.parse(saved) as RsvpForm);
    } catch {
      /* ignore */
    }
  }, []);

  const update = <K extends keyof RsvpForm>(key: K, value: RsvpForm[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const payload = { ...form, name: form.name.trim() };
    setSent(payload);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      /* ignore */
    }
  };

  const reset = () => {
    setSent(null);
    setForm(emptyForm);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="rsvp-modal"
          className="absolute inset-0 z-50 flex items-end justify-center sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label="RSVP form"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 cursor-pointer bg-navy-950/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ y: 80, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="parchment relative mx-3 mb-3 w-[min(100%-1.5rem,400px)] max-h-[88%] overflow-y-auto rounded-[26px] border-2 border-gold-500 p-6 pt-7 text-cocoa-800 shadow-[0_0_0_1px_rgba(255,238,190,0.6),0_0_45px_rgba(243,210,122,0.35),0_24px_60px_rgba(0,0,0,0.6)] sm:mb-0"
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
          >
            <div className="grain pointer-events-none absolute inset-0 rounded-[24px] opacity-50" />
            <div className="pointer-events-none absolute inset-[6px] rounded-[20px] border border-gold-600/70" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-gold-600/60 bg-white/40 text-cocoa-800 transition hover:bg-white/70"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            <div className="relative">
              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center py-4 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.1 }}
                      className="mb-3 text-gold-600"
                    >
                      <HeartIcon filled className="animate-heartbeat h-12 w-12 drop-shadow-[0_0_10px_rgba(212,165,58,.7)]" />
                    </motion.div>
                    <h2 className="gold-text-dark font-script text-5xl leading-tight">Thank You!</h2>
                    <p className="mt-2 font-serif text-lg leading-snug">
                      {sent.attending === "yes" ? (
                        <>
                          Dear <span className="font-semibold">{sent.name}</span>, we can't wait to
                          celebrate with you{Number(sent.guests) > 1 ? ` and your ${Number(sent.guests) - 1} guest${Number(sent.guests) > 2 ? "s" : ""}` : ""}{" "}
                          on {EVENT.date.value}!
                        </>
                      ) : (
                        <>
                          Dear <span className="font-semibold">{sent.name}</span>, you will be dearly
                          missed. Thank you for letting us know.
                        </>
                      )}
                    </p>
                    {sent.message && (
                      <p className="mt-3 font-serif text-base italic text-cocoa-700">“{sent.message}”</p>
                    )}
                    <div className="mt-5 flex gap-3">
                      <button
                        type="button"
                        onClick={reset}
                        className="cursor-pointer rounded-full border border-cocoa-700/50 px-4 py-1.5 font-serif text-sm tracking-wide text-cocoa-700 transition hover:bg-white/50"
                      >
                        Edit response
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer rounded-full border-2 border-gold-500 bg-[#16120f] px-5 py-1.5 font-serif text-sm tracking-widest text-gold-200 uppercase transition hover:bg-[#241c16]"
                      >
                        Close
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={submit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    className="flex flex-col gap-3.5"
                  >
                    <div className="text-center">
                      <HeartIcon className="animate-heartbeat mx-auto h-4 w-4 text-cocoa-700" />
                      <h2 className="gold-text-dark font-script text-5xl leading-tight">RSVP</h2>
                      <p className="-mt-1 font-serif text-base italic text-cocoa-700">
                        Kindly respond by {EVENT.rsvpBy}
                      </p>
                    </div>

                    <label className="block">
                      <span className="mb-1 block font-serif text-sm font-semibold tracking-wide">Your name</span>
                      <input
                        required
                        className="field"
                        placeholder="Full name"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                      />
                    </label>

                    <div>
                      <span className="mb-1 block font-serif text-sm font-semibold tracking-wide">Will you join us?</span>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { v: "yes", label: "Joyfully Accept" },
                            { v: "no", label: "Regretfully Decline" },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.v}
                            type="button"
                            onClick={() => update("attending", opt.v)}
                            className={cn(
                              "cursor-pointer rounded-xl border px-2 py-2 font-serif text-[15px] transition",
                              form.attending === opt.v
                                ? "border-gold-600 bg-[#16120f] text-gold-200 shadow-[0_0_14px_rgba(212,165,58,.45)]"
                                : "border-cocoa-700/40 bg-white/40 text-cocoa-800 hover:bg-white/70",
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {form.attending === "yes" && (
                      <label className="block">
                        <span className="mb-1 block font-serif text-sm font-semibold tracking-wide">
                          Number of guests (including you)
                        </span>
                        <select
                          className="field"
                          value={form.guests}
                          onChange={(e) => update("guests", e.target.value)}
                        >
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}

                    <label className="block">
                      <span className="mb-1 block font-serif text-sm font-semibold tracking-wide">
                        A note for the couple <span className="font-normal italic">(optional)</span>
                      </span>
                      <textarea
                        className="field resize-none"
                        rows={2}
                        placeholder="Your wishes..."
                        value={form.message}
                        onChange={(e) => update("message", e.target.value)}
                      />
                    </label>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="animate-ring mx-auto mt-1 cursor-pointer rounded-2xl border-2 border-gold-500 bg-[#16120f] px-10 py-1.5 shadow-[inset_0_0_0_1px_rgba(243,210,122,0.35)]"
                    >
                      <span className="gold-text font-script text-3xl leading-none">Send RSVP</span>
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
