import { VideoPlayer } from '#/components/ui/media-player/video-player'
import { MediaPlayer } from '#/components/ui/media-player/media-player'
import { MediaSurface } from '#/components/ui/media-player/media-surface'
import { Poster } from '#/components/ui/media-player/poster'
import { ErrorScreen } from '#/components/ui/media-player/error-screen'

const captions = [
  {
    src: '/media/dialect-demo.en.vtt',
    srcLang: 'en',
    label: 'English',
  },
]

const forcedError = {
  code: 'MEDIA_ERR_NETWORK',
  title: 'Unable to connect',
  description: 'The media could not be loaded. Check your connection and try again.',
  retryable: true,
}

export default function VideoPlayerDemo() {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <VideoPlayer
        captions={captions}
        className="max-w-3xl"
        controlsHideDelay={1200}
        poster="/media/sample-poster.jpg"
        src="/media/dialect-demo.mp4"
        subtitle="Two-second local clip · captions, speed, PiP, fullscreen"
        title="Dialect demo"
      />

      <div className="grid max-w-3xl gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <p className="text-2xs font-medium tracking-wide text-fg-3 uppercase">Forced error state</p>
          <MediaPlayer
            className="w-full aspect-video rounded-lg border-[0.5px] border-line-panel"
            kind="video"
            src="/media/dialect-demo.mp4"
            tone="media"
          >
            <MediaSurface />
            <Poster />
            <ErrorScreen details={forcedError} />
          </MediaPlayer>
        </div>
        <div className="flex flex-col gap-1.5">
          <p className="text-2xs font-medium tracking-wide text-fg-3 uppercase">Fallback poster</p>
          <MediaPlayer
            className="w-full aspect-video rounded-lg border-[0.5px] border-line-panel"
            kind="video"
            src="/media/dialect-demo.mp4"
            tone="media"
          >
            <MediaSurface />
            <Poster />
          </MediaPlayer>
        </div>
      </div>

      <div className="grid gap-2 text-xs text-fg-3 sm:grid-cols-3">
        <div className="rounded-md border-[0.5px] border-line-chip bg-panel p-2.5">
          <p className="font-medium text-fg-2">Timeline</p>
          <p className="mt-0.5">Hover for the time chip, drag to scrub, buffered ranges sit behind the playhead.</p>
        </div>
        <div className="rounded-md border-[0.5px] border-line-chip bg-panel p-2.5">
          <p className="font-medium text-fg-2">Chrome</p>
          <p className="mt-0.5">Controls fade while playing; paused, buffering and errors keep them visible.</p>
        </div>
        <div className="rounded-md border-[0.5px] border-line-chip bg-panel p-2.5">
          <p className="font-medium text-fg-2">Keyboard</p>
          <p className="mt-0.5">Space/K, J/L, arrows, M, F, P, C. Click the frame first so the player owns focus.</p>
        </div>
      </div>
    </div>
  )
}
