import { AnimatePresence, motion } from "motion/react";
import { useSiteForm } from "@/components/kit/submitForm";

type SampleModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function SampleModal({ open, onClose }: SampleModalProps) {
  const form = useSiteForm();

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 220, damping: 25 }}
            className="relative w-full max-w-xl overflow-hidden rounded-[var(--radius-card)] bg-card border border-border p-6 sm:p-8 text-foreground shadow-[0_2rem_6rem_rgba(0,0,0,0.85)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sample-modal-title"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex size-9 items-center justify-center rounded-[var(--radius-button)] border border-border/50 bg-secondary/10 text-foreground hover:bg-accent hover:border-accent hover:text-accent-foreground transition-colors"
            >
              <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block size-2 rounded-full bg-accent animate-pulse" />
                <span className="text-[length:var(--text-label)] font-bold uppercase tracking-[0.1em] text-accent">
                  Wasi Chemistry Solutions · Nairobi Lab
                </span>
              </div>
              <h2 id="sample-modal-title" className="text-2xl sm:text-3xl font-[family-name:var(--font-heading)] uppercase font-extrabold tracking-[-0.03em] leading-tight text-foreground">
                Send a Sample for Testing
              </h2>
              <p className="mt-2 text-sm text-foreground/70 leading-relaxed font-sans">
                Fill out the details below to request sample collection or analysis. You can also reach our Nairobi lab directly via email or phone.
              </p>
            </div>

            {/* Success State */}
            {form.sent ? (
              <div className="py-8 text-center flex flex-col items-center">
                <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-accent/15 border border-accent/30 text-accent">
                  <svg className="size-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-[family-name:var(--font-heading)] font-extrabold uppercase tracking-[-0.02em] mb-2 text-foreground">
                  Sample Request Received
                </h3>
                <p className="text-sm text-foreground/80 max-w-md leading-relaxed font-sans">
                  Thank you! Our analytical lab team in Nairobi has received your request. We will review your testing requirements and contact you within 2 hours.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-primary !h-11 px-6 text-sm font-heading font-extrabold uppercase"
                  >
                    Done
                  </button>
                  <a
                    href="mailto:?subject=Sample%20Intake%20Follow-up"
                    className="btn-secondary !h-11 px-6 text-sm font-bold uppercase flex items-center gap-2"
                  >
                    Direct Email ↗
                  </a>
                </div>
              </div>
            ) : (
              /* Intake Form */
              <form onSubmit={form.onSubmit} className="space-y-4">
                {form.honeypot}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sample-name" className="block text-[length:var(--text-label)] uppercase font-bold tracking-[0.08em] text-foreground/80 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="sample-name"
                      type="text"
                      name="name"
                      required
                      placeholder="Jane Doe"
                      className="w-full rounded-[var(--radius-button)] border border-border/60 bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/35 transition-colors focus:border-accent focus:bg-background focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="sample-company" className="block text-[length:var(--text-label)] uppercase font-bold tracking-[0.08em] text-foreground/80 mb-1.5">
                      Company / Organization *
                    </label>
                    <input
                      id="sample-company"
                      type="text"
                      name="organization"
                      required
                      placeholder="AgriCorp Ltd"
                      className="w-full rounded-[var(--radius-button)] border border-border/60 bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/35 transition-colors focus:border-accent focus:bg-background focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sample-email" className="block text-[length:var(--text-label)] uppercase font-bold tracking-[0.08em] text-foreground/80 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="sample-email"
                      type="email"
                      name="email"
                      required
                      placeholder=""
                      className="w-full rounded-[var(--radius-button)] border border-border/60 bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/35 transition-colors focus:border-accent focus:bg-background focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="sample-phone" className="block text-[length:var(--text-label)] uppercase font-bold tracking-[0.08em] text-foreground/80 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="sample-phone"
                      type="tel"
                      name="phone"
                      required
                      placeholder="+254 700 000000"
                      className="w-full rounded-[var(--radius-button)] border border-border/60 bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/35 transition-colors focus:border-accent focus:bg-background focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label htmlFor="sample-category" className="block text-[length:var(--text-label)] uppercase font-bold tracking-[0.08em] text-foreground/80 mb-1.5">
                      Testing Category *
                    </label>
                    <select
                      id="sample-category"
                      name="sample_category"
                      required
                      className="w-full rounded-[var(--radius-button)] border border-border/60 bg-background/60 px-3.5 py-2.5 text-sm text-foreground transition-colors focus:border-accent focus:bg-background focus:outline-none"
                    >
                      <option value="Water Quality & Effluent" className="bg-card text-foreground">Water Quality & Effluent Analysis</option>
                      <option value="Food, Spices & Agriculture" className="bg-card text-foreground">Food, Spices & Agricultural Products</option>
                      <option value="Chemical Purity & Heavy Metals" className="bg-card text-foreground">Chemical Purity & ICP-OES Heavy Metals</option>
                      <option value="pH, Conductivity & Titration" className="bg-card text-foreground">pH, Conductivity & Titration</option>
                      <option value="Regulatory & Export Compliance" className="bg-card text-foreground">Regulatory & Export Compliance</option>
                      <option value="Custom Applied Research" className="bg-card text-foreground">Custom Analytical Testing / Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="sample-details" className="block text-[length:var(--text-label)] uppercase font-bold tracking-[0.08em] text-foreground/80 mb-1.5">
                      Sample Description & Testing Requirements *
                    </label>
                    <textarea
                      id="sample-details"
                      name="details"
                      rows={3}
                      required
                      placeholder="Describe your sample, number of units, batch numbers, or specific parameters to test..."
                      className="w-full rounded-[var(--radius-button)] border border-border/60 bg-background/60 px-3.5 py-2.5 text-sm text-foreground placeholder:text-foreground/35 transition-colors focus:border-accent focus:bg-background focus:outline-none"
                    />
                  </div>
                </div>

                {form.failed && (
                  <div className="p-3.5 rounded-[var(--radius)] bg-accent/10 border border-accent/40 text-xs text-accent leading-relaxed">
                    {form.error || "Could not submit form. Please check your network or send us a direct email below."}
                  </div>
                )}

                <div className="pt-2 flex flex-col gap-3">
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="btn-primary !h-12 w-full justify-center text-sm font-heading font-extrabold uppercase tracking-wider disabled:opacity-50"
                  >
                    {form.sending ? "Submitting Sample Intake..." : "Submit Sample Intake Request"}
                  </button>

                  <div className="relative my-1 flex items-center justify-center">
                    <span className="w-full border-t border-border/30" />
                    <span className="absolute bg-card px-3 text-[length:var(--text-label)] font-bold uppercase tracking-[0.12em] text-foreground/50">
                      OR REACH US DIRECTLY
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 rounded-[var(--radius)] bg-secondary/10 border border-border/30 text-xs">
                    <div className="text-foreground/80 font-sans leading-relaxed">
                      <p><strong>Phone:</strong> +254 700 000 000</p>
                    </div>
                    <a
                      href="mailto:?subject=Direct%20Sample%20Intake%20Request%20-%20Wasi%20Chemistry"
                      className="btn-secondary !h-9 px-4 text-xs font-bold uppercase whitespace-nowrap"
                    >
                      Open Email Client ↗
                    </a>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
