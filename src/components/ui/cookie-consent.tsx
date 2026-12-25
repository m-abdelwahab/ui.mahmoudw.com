"use client"

/**
 * Cookie consent bar with a preferences dialog and a reopen control.
 *
 * Behaviour adapted from Arc UI's Cookie consent
 * (https://uiarc.dev/components/cookie-consent).
 * Copyright (c) 2026 Elia Kuratli — MIT licence.
 * Rebuilt with the system's tokens, dialog grammar and control roles.
 */

import * as React from "react"
import { cn } from "cn"

import { SettingsIcon } from "#/components/icons/icon"
import { Button } from "#/components/ui/button"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "#/components/ui/dialog"
import { Label } from "#/components/ui/label"
import { Switch } from "#/components/ui/switch"

export interface CookieCategory {
  id: string
  label: string
  description?: string
  /** Required categories are always on and show "Always on". */
  required?: boolean
  defaultEnabled?: boolean
}

export type CookieConsentValue = Record<string, boolean>
export type CookieConsentAction = "accept-all" | "reject-all" | "save" | "reset"

export interface CookieConsentDetail {
  action: CookieConsentAction
  updatedAt: Date
}

export interface StoredCookieConsent {
  value: CookieConsentValue
  version: string
  updatedAt: Date
}

export interface CookieConsentHandle {
  openPreferences: () => void
  closePreferences: () => void
  reset: () => void
}

export interface CookieConsentLabels {
  message: string
  customize: string
  acceptAll: string
  rejectAll: string
  save: string
  preferencesTitle: string
  preferencesDescription: string
  reopen: string
  alwaysOn: string
}

const DEFAULT_COOKIE_CATEGORIES: CookieCategory[] = [
  {
    id: "necessary",
    label: "Strictly necessary",
    description: "Sign-in, security and preferences. The workspace cannot run without these.",
    required: true,
    defaultEnabled: true,
  },
  {
    id: "preferences",
    label: "Preferences",
    description: "Remembers your theme, density and the views you last opened.",
    defaultEnabled: true,
  },
  {
    id: "analytics",
    label: "Analytics",
    description: "Aggregate usage data that tells us which parts of the product are used.",
  },
  {
    id: "marketing",
    label: "Marketing",
    description: "Campaign attribution and product announcements measured across sites.",
  },
]

const DEFAULT_LABELS: CookieConsentLabels = {
  message:
    "We use cookies to keep the workspace running and to understand how it is used.",
  customize: "Customize",
  acceptAll: "Accept all",
  rejectAll: "Reject all",
  save: "Save choices",
  preferencesTitle: "Cookie preferences",
  preferencesDescription:
    "Choose which categories may run. Strictly necessary cookies are always on.",
  reopen: "Cookie settings",
  alwaysOn: "Always on",
}

const DEFAULT_STORAGE_KEY = "demo:cookie-consent"

function storage() {
  try {
    if (typeof window === "undefined") return null
    return window.localStorage
  } catch {
    return null
  }
}

export function readCookieConsent(
  storageKey: string = DEFAULT_STORAGE_KEY,
  version = "1"
): StoredCookieConsent | null {
  const store = storage()
  if (!store) return null
  try {
    const raw = store.getItem(storageKey)
    if (!raw) return null
    const parsed = JSON.parse(raw) as {
      value?: CookieConsentValue
      version?: string
      updatedAt?: string
    }
    if (!parsed || parsed.version !== version || !parsed.value) return null
    return {
      value: parsed.value,
      version: parsed.version,
      updatedAt: new Date(parsed.updatedAt ?? 0),
    }
  } catch {
    return null
  }
}

export function writeCookieConsent(
  storageKey: string,
  version: string,
  value: CookieConsentValue
) {
  const store = storage()
  if (!store) return
  try {
    store.setItem(
      storageKey,
      JSON.stringify({ value, version, updatedAt: new Date().toISOString() })
    )
  } catch {
    // Storage can be full or blocked; consent still applies for this page.
  }
}

export function clearCookieConsent(storageKey: string = DEFAULT_STORAGE_KEY) {
  storage()?.removeItem(storageKey)
}

/** Merges a stored choice with the current category list. */
export function resolveConsent(
  categories: CookieCategory[],
  value: CookieConsentValue | null
): CookieConsentValue {
  const next: CookieConsentValue = {}
  for (const category of categories) {
    next[category.id] = category.required
      ? true
      : (value?.[category.id] ?? category.defaultEnabled ?? false)
  }
  return next
}

export function consentFor(
  categories: CookieCategory[],
  action: Exclude<CookieConsentAction, "reset">,
  draft?: CookieConsentValue
): CookieConsentValue {
  const next: CookieConsentValue = {}
  for (const category of categories) {
    next[category.id] = category.required
      ? true
      : action === "accept-all"
        ? true
        : action === "reject-all"
          ? false
          : (draft?.[category.id] ?? category.defaultEnabled ?? false)
  }
  return next
}

export interface CookieConsentProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "onChange" | "title" | "defaultValue"
  > {
  /** Groups of cookies. Required categories are always on. */
  categories?: CookieCategory[]
  /** Controlled saved choice. null means the visitor has not decided. */
  value?: CookieConsentValue | null
  /** Starting choice when uncontrolled. */
  defaultValue?: CookieConsentValue | null
  /** Called on accept-all, reject-all, save or reset. */
  onChange?: (value: CookieConsentValue | null, detail: CookieConsentDetail) => void
  /** Remembers the choice in localStorage under this key. */
  storageKey?: string
  /** Bump when categories or the policy change; older choices are ignored. */
  version?: string
  /** Controlled open state of the preferences dialog. */
  preferencesOpen?: boolean
  /** Opens the preferences dialog on first render when uncontrolled. */
  defaultPreferencesOpen?: boolean
  onPreferencesOpenChange?: (open: boolean) => void
  /** Link to the full policy, shown in the bar and dialog. */
  policy?: { label: string; href?: string; onClick?: () => void }
  /** Where the bar and reopen control sit along the bottom edge. */
  position?: "bottom" | "bottom-left" | "bottom-right"
  /** fixed pins to the viewport; absolute fills the nearest positioned ancestor. */
  strategy?: "fixed" | "absolute"
  /** Keeps a reopen control after a choice so visitors can change their mind. */
  showReopenButton?: boolean
  /** Overrides for the visible copy. */
  labels?: Partial<CookieConsentLabels>
  ref?: React.Ref<CookieConsentHandle>
}

function CookieConsent({
  categories = DEFAULT_COOKIE_CATEGORIES,
  value,
  defaultValue = null,
  onChange,
  storageKey = DEFAULT_STORAGE_KEY,
  version = "1",
  preferencesOpen,
  defaultPreferencesOpen = false,
  onPreferencesOpenChange,
  policy,
  position = "bottom",
  strategy = "fixed",
  showReopenButton = true,
  labels,
  className,
  ref,
  ...props
}: CookieConsentProps) {
  const copy = { ...DEFAULT_LABELS, ...labels }
  const controlled = value !== undefined
  const [internal, setInternal] = React.useState<CookieConsentValue | null>(
    defaultValue
  )
  const [hydrated, setHydrated] = React.useState(false)
  const [internalOpen, setInternalOpen] = React.useState(defaultPreferencesOpen)
  const [draft, setDraft] = React.useState<CookieConsentValue>(() =>
    resolveConsent(categories, defaultValue)
  )
  const reopenRef = React.useRef<HTMLButtonElement>(null)
  const titleRef = React.useRef<HTMLHeadingElement>(null)
  const focusReopen = React.useRef(false)

  React.useEffect(() => {
    if (!controlled) {
      const stored = readCookieConsent(storageKey, version)
      if (stored) setInternal(stored.value)
    }
    setHydrated(true)
  }, [controlled, storageKey, version])

  const current = controlled ? value : internal
  const decided = current !== null
  const open = preferencesOpen ?? internalOpen

  function setOpen(next: boolean) {
    if (preferencesOpen === undefined) setInternalOpen(next)
    onPreferencesOpenChange?.(next)
    if (next) setDraft(resolveConsent(categories, current))
  }

  React.useImperativeHandle(ref, () => ({
    openPreferences: () => setOpen(true),
    closePreferences: () => setOpen(false),
    reset: () => reset(),
  }))

  function finish(
    next: CookieConsentValue,
    action: Exclude<CookieConsentAction, "reset">
  ) {
    if (!controlled) setInternal(next)
    writeCookieConsent(storageKey, version, next)
    onChange?.(next, { action, updatedAt: new Date() })
    setOpen(false)
    focusReopen.current = true
  }

  function reset() {
    clearCookieConsent(storageKey)
    if (!controlled) setInternal(null)
    onChange?.(null, { action: "reset", updatedAt: new Date() })
    setOpen(false)
  }

  React.useEffect(() => {
    if (!decided || !focusReopen.current) return
    focusReopen.current = false
    const timer = setTimeout(() => reopenRef.current?.focus(), 0)
    return () => clearTimeout(timer)
  }, [decided, open])

  const optional = categories.filter((category) => !category.required)
  const allowed = optional.filter((category) => draft[category.id]).length
  const saveHintId = React.useId()
  const messageId = React.useId()

  const anchor =
    position === "bottom-left"
      ? "left-4"
      : position === "bottom-right"
        ? "right-4"
        : "left-1/2 -translate-x-1/2"
  const reopenAnchor =
    position === "bottom-right" ? "right-4 bottom-4" : "left-4 bottom-4"

  const policyLink = policy ? (
    policy.href ? (
      <a
        href={policy.href}
        onClick={policy.onClick}
        className="text-fg-2 underline underline-offset-3 hover:text-fg-1"
      >
        {policy.label}
      </a>
    ) : (
      <button
        type="button"
        onClick={policy.onClick}
        className="text-fg-2 underline underline-offset-3 hover:text-fg-1"
      >
        {policy.label}
      </button>
    )
  ) : null

  return (
    <>
      {hydrated && !decided ? (
        <div
          data-slot="cookie-consent"
          className={cn(
            "pointer-events-none z-40",
            strategy === "fixed" ? "fixed inset-0" : "absolute inset-0",
            className
          )}
          {...props}
        >
          <div
            role="dialog"
            aria-modal="false"
            aria-labelledby={`${messageId}-title`}
            aria-describedby={messageId}
            className={cn(
              "pointer-events-auto absolute bottom-4 flex w-[calc(100%-2rem)] max-w-[660px] flex-col gap-3 rounded-xl border-[0.5px] border-line-floating bg-floating p-3 shadow-menu sm:flex-row sm:items-start",
              anchor
            )}
          >
            <div className="min-w-0 flex-1">
              <p
                id={`${messageId}-title`}
                className="text-xs font-medium text-fg-1"
              >
                Cookies
              </p>
              <p id={messageId} className="mt-0.5 text-xs text-fg-3">
                {copy.message} {policyLink}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
              <Button size="xs" variant="ghost" onClick={() => setOpen(true)}>
                {copy.customize}
              </Button>
              <Button
                size="xs"
                variant="secondary"
                onClick={() => finish(consentFor(categories, "reject-all"), "reject-all")}
              >
                {copy.rejectAll}
              </Button>
              <Button
                size="xs"
                onClick={() => finish(consentFor(categories, "accept-all"), "accept-all")}
              >
                {copy.acceptAll}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {hydrated && decided && showReopenButton ? (
        <div
          className={cn(
            "z-40",
            strategy === "fixed" ? "fixed" : "absolute",
            reopenAnchor
          )}
        >
          <button
            ref={reopenRef}
            type="button"
            aria-haspopup="dialog"
            aria-label={copy.reopen}
            onClick={() => setOpen(true)}
            className="inline-flex h-control items-center gap-1.5 rounded-lg border-[0.5px] border-line-floating bg-floating px-2.5 text-xs font-medium text-fg-2 shadow-menu outline-none transition-colors duration-hover-out hover:bg-control-hover hover:text-fg-1 hover:duration-instant focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-1 active:duration-instant"
          >
            <SettingsIcon className="size-3.5" />
            {copy.reopen}
          </button>
        </div>
      ) : null}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          initialFocus={titleRef}
          className="sm:max-w-[420px]"
        >
          <DialogHeader className="pr-12">
            <DialogTitle ref={titleRef} tabIndex={-1} className="outline-none">
              {copy.preferencesTitle}
            </DialogTitle>
            <DialogDescription>{copy.preferencesDescription}</DialogDescription>
            {policyLink ? (
              <div className="text-xs text-fg-3">{policyLink}</div>
            ) : null}
          </DialogHeader>

          <DialogBody>
            <div className="flex flex-col">
              {categories.map((category) => {
                const descriptionId = `${category.id}-description`
                return (
                  <div
                    key={category.id}
                    className="flex items-start justify-between gap-6 border-b-[0.5px] border-line-panel py-3 last:border-b-0"
                  >
                    <div className="min-w-0">
                      <Label
                        htmlFor={`cookie-${category.id}`}
                        className="text-xs font-medium text-fg-1"
                      >
                        {category.label}
                      </Label>
                      {category.description ? (
                        <p
                          id={descriptionId}
                          className="mt-0.5 text-2xs text-fg-3"
                        >
                          {category.description}
                        </p>
                      ) : null}
                    </div>
                    {category.required ? (
                      <span className="shrink-0 pt-0.5 text-2xs text-fg-3">
                        {copy.alwaysOn}
                      </span>
                    ) : (
                      <Switch
                        id={`cookie-${category.id}`}
                        checked={draft[category.id] ?? false}
                        onCheckedChange={(checked) =>
                          setDraft((items) => ({
                            ...items,
                            [category.id]: checked,
                          }))
                        }
                        aria-describedby={
                          category.description ? descriptionId : undefined
                        }
                      />
                    )}
                  </div>
                )
              })}
            </div>
            <p id={saveHintId} className="sr-only">
              {allowed} of {optional.length} optional categories allowed.
            </p>
          </DialogBody>

          <DialogFooter>
            <Button
              variant="outline"
              size="lg"
              onClick={() =>
                finish(consentFor(categories, "reject-all"), "reject-all")
              }
            >
              {copy.rejectAll}
            </Button>
            <Button
              variant="secondary"
              size="lg"
              aria-describedby={saveHintId}
              onClick={() =>
                finish(consentFor(categories, "save", draft), "save")
              }
            >
              {copy.save}
            </Button>
            <Button
              size="lg"
              onClick={() =>
                finish(consentFor(categories, "accept-all"), "accept-all")
              }
            >
              {copy.acceptAll}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export { CookieConsent }
