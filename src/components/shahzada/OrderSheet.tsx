"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  buildOrderText,
  formatRs,
  itemName,
  whatsAppLink,
} from "@/data/menu";
import {
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  WhatsAppIcon,
} from "./Decor";
import { useLang } from "./LanguageProvider";
import { useOrder } from "./OrderProvider";

export function OrderSheet() {
  const {
    isSheetOpen,
    closeSheet,
    lines,
    itemCount,
    total,
    increment,
    decrement,
    removeLine,
    clear,
  } = useOrder();
  const { lang, copy } = useLang();
  const isUr = lang === "ur";
  const c = copy.sheet;

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [touched, setTouched] = useState({ name: false, address: false });
  const [sent, setSent] = useState<"saved" | "unsaved" | false>(false);
  const [orderId, setOrderId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState<{
    name?: string;
    address?: string;
    items?: string;
    form?: string;
  }>({});
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  const nameError = serverErrors.name
    ? isUr
      ? c.nameError
      : serverErrors.name
    : touched.name && name.trim().length < 2
      ? c.nameError
      : "";
  const addressError = serverErrors.address
    ? isUr
      ? c.addressError
      : serverErrors.address
    : touched.address && address.trim().length < 4
      ? c.addressError
      : "";
  const itemsErrorText = serverErrors.items
    ? isUr
      ? c.itemsError
      : serverErrors.items
    : serverErrors.form
      ? isUr
        ? c.formError
        : serverErrors.form
      : "";

  useLayoutEffect(() => {
    if (!isSheetOpen) return;

    previousFocus.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const target = panelRef.current?.querySelector<HTMLElement>(
      "[data-autofocus]",
    );
    (target ?? panelRef.current)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSheet();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.offsetParent !== null);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!panelRef.current.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus?.();
    };
  }, [isSheetOpen, closeSheet]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setTouched({ name: true, address: true });
    setServerErrors({});
    setSent(false);
    if (
      lines.length === 0 ||
      name.trim().length < 2 ||
      address.trim().length < 4
    ) {
      return;
    }

    setSubmitting(true);

    const popup = window.open("about:blank", "_blank");
    if (popup) popup.opener = null;

    const openWhatsApp = (url: string) => {
      if (popup && !popup.closed) {
        popup.location.href = url;
      } else {
        window.location.assign(url);
      }
    };

    const localMessage = buildOrderText({
      name,
      address,
      lang,
      lines: lines.map((line) => ({
        name: itemName(line.item, lang),
        quantity: line.quantity,
        lineTotal: line.lineTotal,
      })),
    });
    const localUrl = whatsAppLink(localMessage);

    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 8000);
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          address,
          lang,
          items: lines.map((line) => ({
            id: line.item.id,
            quantity: line.quantity,
          })),
        }),
        signal: controller.signal,
      });
      window.clearTimeout(timeout);

      const data = (await response.json().catch(() => null)) as {
        orderId?: string;
        whatsAppUrl?: string;
        errors?: {
          name?: string;
          address?: string;
          items?: string;
          form?: string;
        };
      } | null;

      if (response.ok && data?.whatsAppUrl) {
        openWhatsApp(data.whatsAppUrl);
        setOrderId(data.orderId ?? "");
        setSent("saved");
        return;
      }

      if (
        response.status >= 400 &&
        response.status < 500 &&
        data?.errors &&
        Object.keys(data.errors).length > 0
      ) {
        popup?.close();
        setServerErrors(data.errors);
        return;
      }

      openWhatsApp(localUrl);
      setSent("unsaved");
    } catch {
      openWhatsApp(localUrl);
      setSent("unsaved");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isSheetOpen) return null;

  return (
    <div className="sheet-overlay fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        tabIndex={-1}
        aria-label={c.closeAria}
        className="absolute inset-0 cursor-default bg-indigo-deep/80"
        onClick={closeSheet}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ticket-title"
        tabIndex={-1}
        className="sheet-panel relative z-10 flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-xl border-2 border-sunrise bg-cream text-indigo shadow-paper sm:rounded-xl"
      >
        <div className="flex items-start justify-between gap-4 bg-indigo px-5 py-4 text-cream">
          <div>
            <p
              className={
                isUr
                  ? "text-[13px] font-semibold text-sunrise"
                  : "font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sunrise"
              }
            >
              {c.brand}
            </p>
            <h2
              id="ticket-title"
              className={
                isUr
                  ? "urdu mt-1 text-2xl leading-[1.8] text-cream"
                  : "mt-1 font-display text-xl text-cream"
              }
            >
              {lines.length === 0 ? c.titleEmpty : c.titleSend}
            </h2>
          </div>
          <button
            type="button"
            data-autofocus
            onClick={closeSheet}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border-2 border-cream/40 text-cream transition-colors hover:border-sunrise hover:text-sunrise"
            aria-label={c.closeAria}
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-indigo/30 bg-cream-soft text-sunrise-deep">
                <WhatsAppIcon className="h-7 w-7" />
              </span>
              <h3
                className={
                  isUr
                    ? "urdu text-xl leading-[1.8] text-indigo-deep"
                    : "font-display text-lg text-indigo-deep"
                }
              >
                {c.emptyTitle}
              </h3>
              <p
                className={
                  isUr
                    ? "max-w-[34ch] text-sm leading-loose text-muted-dark"
                    : "max-w-[34ch] text-sm leading-relaxed text-muted-dark"
                }
              >
                {c.emptyBody}
              </p>
              <a
                href="#board"
                onClick={closeSheet}
                className={
                  isUr
                    ? "mt-2 flex h-13 items-center justify-center rounded-md bg-sunrise px-5 text-base font-semibold text-indigo-deep transition-colors hover:bg-board-gold"
                    : "mt-2 flex h-13 items-center justify-center rounded-md bg-sunrise px-5 font-display text-sm text-indigo-deep transition-colors hover:bg-board-gold"
                }
              >
                {c.emptyCta}
              </a>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-dashed divide-indigo/20 px-5">
                {lines.map((line) => {
                  const lineName = itemName(line.item, lang);
                  return (
                    <li key={line.item.id} className="py-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p
                            className={
                              isUr
                                ? "urdu text-lg leading-[1.8] text-indigo"
                                : "font-semibold leading-snug text-indigo"
                            }
                          >
                            {lineName}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-muted-dark">
                            {formatRs(line.item.price, lang)} {c.each}
                          </p>
                        </div>
                        <p className="shrink-0 font-mono text-base font-semibold tabular-nums text-chilli-deep">
                          {formatRs(line.lineTotal, lang)}
                        </p>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div
                          className="flex items-center gap-1"
                          role="group"
                          aria-label={copy.counter.quantityAria(lineName)}
                        >
                          <button
                            type="button"
                            onClick={() => decrement(line.item.id)}
                            className="flex h-11 w-11 items-center justify-center rounded-md border-2 border-indigo bg-cream text-indigo transition-colors hover:border-sunrise hover:bg-sunrise"
                            aria-label={copy.counter.removeOne(lineName)}
                          >
                            <MinusIcon className="h-4 w-4" />
                          </button>
                          <span
                            aria-live="polite"
                            className="w-8 text-center font-mono text-base font-semibold tabular-nums"
                          >
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => increment(line.item.id)}
                            className="flex h-11 w-11 items-center justify-center rounded-md border-2 border-indigo bg-cream text-indigo transition-colors hover:border-sunrise hover:bg-sunrise"
                            aria-label={copy.counter.addOne(lineName)}
                          >
                            <PlusIcon className="h-4 w-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeLine(line.item.id)}
                          className={
                            isUr
                              ? "flex h-11 items-center gap-1.5 rounded-md px-2 text-[13px] font-semibold text-chilli-deep transition-colors hover:bg-chilli/10"
                              : "flex h-11 items-center gap-1.5 rounded-md px-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-chilli-deep transition-colors hover:bg-chilli/10"
                          }
                          aria-label={c.removeAria(lineName)}
                        >
                          <TrashIcon className="h-4 w-4" />
                          {c.remove}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between gap-3 border-t-2 border-indigo bg-cream-soft px-5 py-3">
                <div>
                  <p
                    className={
                      isUr
                        ? "text-[13px] font-semibold text-muted-dark"
                        : "font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-dark"
                    }
                  >
                    {c.total(itemCount)}
                  </p>
                  <p className="text-[12px] text-muted-dark">{c.freeDelivery}</p>
                </div>
                <p
                  className={
                    isUr
                      ? "text-2xl font-bold tabular-nums text-indigo-deep"
                      : "font-display text-2xl tabular-nums text-indigo-deep"
                  }
                >
                  {formatRs(total, lang)}
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="px-5 py-4">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="order-name"
                      className={
                        isUr
                          ? "block text-[14px] font-semibold text-indigo"
                          : "block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo"
                      }
                    >
                      {c.nameLabel}
                    </label>
                    <input
                      id="order-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={60}
                      value={name}
                      placeholder={c.namePlaceholder}
                      onChange={(event) => {
                        setName(event.target.value);
                        setSent(false);
                        setServerErrors((current) => ({
                          ...current,
                          name: undefined,
                        }));
                      }}
                      onBlur={() =>
                        setTouched((current) => ({
                          ...current,
                          name: true,
                        }))
                      }
                      aria-invalid={Boolean(nameError)}
                      aria-describedby={
                        nameError ? "order-name-error" : undefined
                      }
                      className={`mt-1.5 h-12 w-full rounded-md border-2 bg-cream px-3.5 text-base text-indigo placeholder:text-muted-dark/60 focus:border-sunrise focus:outline-none focus:ring-4 focus:ring-sunrise/30 ${
                        nameError ? "border-chilli" : "border-indigo/25"
                      }`}
                    />
                    {nameError && (
                      <p
                        id="order-name-error"
                        role="alert"
                        className={
                          isUr
                            ? "mt-1 text-[13px] font-medium text-chilli-deep"
                            : "mt-1 font-mono text-[11px] font-medium text-chilli-deep"
                        }
                      >
                        {nameError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="order-address"
                      className={
                        isUr
                          ? "block text-[14px] font-semibold text-indigo"
                          : "block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo"
                      }
                    >
                      {c.addressLabel}
                    </label>
                    <textarea
                      id="order-address"
                      name="address"
                      rows={2}
                      autoComplete="street-address"
                      maxLength={160}
                      value={address}
                      placeholder={c.addressPlaceholder}
                      onChange={(event) => {
                        setAddress(event.target.value);
                        setSent(false);
                        setServerErrors((current) => ({
                          ...current,
                          address: undefined,
                        }));
                      }}
                      onBlur={() =>
                        setTouched((current) => ({
                          ...current,
                          address: true,
                        }))
                      }
                      aria-invalid={Boolean(addressError)}
                      aria-describedby={
                        addressError ? "order-address-error" : undefined
                      }
                      className={`mt-1.5 w-full resize-none rounded-md border-2 bg-cream px-3.5 py-3 text-base text-indigo placeholder:text-muted-dark/60 focus:border-sunrise focus:outline-none focus:ring-4 focus:ring-sunrise/30 ${
                        addressError ? "border-chilli" : "border-indigo/25"
                      }`}
                    />
                    {addressError && (
                      <p
                        id="order-address-error"
                        role="alert"
                        className={
                          isUr
                            ? "mt-1 text-[13px] font-medium text-chilli-deep"
                            : "mt-1 font-mono text-[11px] font-medium text-chilli-deep"
                        }
                      >
                        {addressError}
                      </p>
                    )}
                  </div>
                </div>

                {itemsErrorText && (
                  <div
                    role="alert"
                    className="mt-4 rounded-md border-2 border-chilli/40 bg-chilli/10 px-3.5 py-3 text-sm font-medium text-chilli-deep"
                  >
                    <p>{itemsErrorText}</p>
                    {serverErrors.items && (
                      <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className={
                          isUr
                            ? "mt-2 flex h-11 items-center rounded-md border-2 border-chilli px-3.5 text-[13px] font-semibold text-chilli-deep transition-colors hover:bg-chilli hover:text-cream"
                            : "mt-2 flex h-11 items-center rounded-md border-2 border-chilli px-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-chilli-deep transition-colors hover:bg-chilli hover:text-cream"
                        }
                      >
                        {c.reload}
                      </button>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className={
                    isUr
                      ? "mt-5 flex h-14 w-full items-center justify-center gap-2.5 rounded-md bg-mint px-5 text-base font-semibold text-cream transition-colors hover:bg-mint-deep disabled:cursor-wait disabled:opacity-70"
                      : "mt-5 flex h-14 w-full items-center justify-center gap-2.5 rounded-md bg-mint px-5 font-display text-sm text-cream transition-colors hover:bg-mint-deep disabled:cursor-wait disabled:opacity-70"
                  }
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {submitting ? c.submitting : c.submit}
                </button>

                <p role="status" aria-live="polite" className="mt-3">
                  {sent === "saved" && (
                    <span className="block rounded-md border-2 border-mint/30 bg-mint/10 px-3.5 py-2.5 text-sm font-medium text-mint-deep">
                      {c.saved(orderId)}
                    </span>
                  )}
                  {sent === "unsaved" && (
                    <span className="block rounded-md border-2 border-sunrise/50 bg-sunrise/15 px-3.5 py-2.5 text-sm font-medium text-indigo">
                      {c.unsaved}
                    </span>
                  )}
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="max-w-[36ch] text-[12px] leading-relaxed text-muted-dark">
                    {c.disclaimer}
                  </p>
                  <button
                    type="button"
                    onClick={clear}
                    className={
                      isUr
                        ? "flex h-11 items-center rounded-md px-2.5 text-[13px] font-semibold text-chilli-deep transition-colors hover:bg-chilli/10"
                        : "flex h-11 items-center rounded-md px-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-chilli-deep transition-colors hover:bg-chilli/10"
                    }
                  >
                    {c.clear}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
