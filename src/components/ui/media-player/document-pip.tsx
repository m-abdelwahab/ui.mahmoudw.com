import { useEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { Button } from "../button"

type PipWindow = Window & {
  documentPictureInPicture?: {
    requestWindow(options: { width: number; height: number }): Promise<Window>
  }
}

export function documentPip() {
  return (window as PipWindow).documentPictureInPicture
}

// React delegates events to the portal root. Moving that root keeps the same
// video, playback position, caption track and controls alive across documents.
export function MovablePlayer({ children }: { children: ReactNode }) {
  const slot = useRef<HTMLDivElement>(null)
  const [host, setHost] = useState<HTMLDivElement>()
  useEffect(() => {
    if (!documentPip()) return
    const node = document.createElement("div")
    node.dataset.playerHost = ""
    slot.current!.append(node)
    setHost(node)
    return () => {
      if (node.ownerDocument !== document) node.ownerDocument.defaultView?.close()
      node.remove()
    }
  }, [])
  return (
    <div ref={slot} className="relative aspect-video">
      {host ? createPortal(children, host) : children}
      {host && (
        <div className="absolute inset-0 hidden place-items-center rounded-lg bg-control only:grid">
          <Button
            onClick={() => {
              if (host.ownerDocument !== document) host.ownerDocument.defaultView?.close()
            }}
          >
            Return to page
          </Button>
        </div>
      )}
    </div>
  )
}

export async function openPlayerWindow(host: HTMLElement, onClose: () => void) {
  const slot = host.parentElement!
  const pip = await documentPip()!.requestWindow({ width: 480, height: 270 })
  if (!slot.isConnected) {
    pip.close()
    return
  }
  const doc = pip.document
  doc.documentElement.className = document.documentElement.className
  for (const sheet of document.querySelectorAll('style, link[rel="stylesheet"]')) {
    doc.head.append(sheet.cloneNode(true))
  }
  const style = doc.createElement("style")
  style.textContent = `
    body { margin: 0; overflow: hidden; background: black }
    [data-player-host] [data-slot="media-player"] { height: 100dvh; aspect-ratio: auto; border: none; border-radius: 0 }
    [data-slot="fullscreen-button"] { display: none }
    [data-player-host] [data-slot="pip-button"] { display: inline-flex }
  `
  doc.head.append(style)
  pip.addEventListener(
    "pagehide",
    () => {
      if (slot.isConnected) slot.append(host)
      onClose()
    },
    { once: true },
  )
  doc.body.append(host)
  return pip
}
