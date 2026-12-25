import { cn } from "cn"

/**
 * One class vocabulary for the floating menu family (dropdown, context menu,
 * menubar submenus). Grammar: DESIGN_RULES.md "Menu / list grammar" — surface
 * `bg-floating border-line-floating rounded-xl shadow-menu p-1.5`, 32px items,
 * 16px icons, right-aligned keycaps, one `bg-highlight` for pointer + keyboard.
 *
 * The behaviour/primitive is Base UI Menu / Context Menu (MIT, Material-UI SAS);
 * these strings are ours and live here so the families cannot drift apart.
 */

/** Popup surface shared by every menu and submenu. */
export const MENU_CONTENT =
  "z-50 max-h-(--available-height) min-w-[180px] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-xl border-[0.5px] border-line-floating bg-floating p-1.5 text-fg-2 shadow-menu outline-none data-open:animate-pop-in data-closed:animate-pop-out data-closed:overflow-hidden"

/** An interactive row: 32px, 8px gap, hover/keyboard highlight, 16px icons. */
export const MENU_ITEM = cn(
  "relative flex h-8 cursor-default items-center gap-2 rounded-menu-item px-2 text-sm text-fg-2 outline-hidden select-none",
  "data-highlighted:bg-highlight data-highlighted:text-fg-1",
  "data-inset:pl-8",
  "data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-highlight data-[variant=destructive]:data-highlighted:text-destructive data-[variant=destructive]:*:[svg]:text-destructive",
  "data-disabled:pointer-events-none data-disabled:opacity-60",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-fg-3"
)

/** A row that opens a submenu: highlighted while the submenu is open. */
export const MENU_SUB_TRIGGER = cn(
  MENU_ITEM,
  "data-open:bg-highlight data-open:text-fg-1"
)

/** Checkbox and radio rows reserve a trailing indicator column. */
export const MENU_TOGGLE_ITEM = cn(MENU_ITEM, "w-full pr-8")

/** Group caption: 12/500, 28px band, aligned to the item label. */
export const MENU_LABEL = cn(
  "flex h-7 items-center px-2 text-xs font-medium text-fg-3 select-none",
  "data-inset:pl-8"
)

/** Separator: 12px block, hairline in the floating border role. */
export const MENU_SEPARATOR = "-mx-1.5 my-1.5 h-px bg-line-floating"

/** Trailing keycap text; the 4px right margin offsets the chevron glyph inset. */
export const MENU_SHORTCUT =
  "ml-auto mr-1 text-2xs font-medium tracking-normal text-fg-3"

/** Trailing check/selected marker slot shared by checkbox and radio rows. */
export const MENU_INDICATOR =
  "pointer-events-none absolute right-2 flex size-4 items-center justify-center"
