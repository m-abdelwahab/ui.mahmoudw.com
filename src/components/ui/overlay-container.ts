import { createContext } from "react"

// Overlays must follow their trigger into fullscreen or a floating player window.
export const OverlayContainer = createContext<HTMLElement | undefined>(undefined)
