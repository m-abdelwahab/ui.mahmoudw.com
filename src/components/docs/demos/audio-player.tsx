import { AudioPlayer } from '#/components/ui/media-player/audio-player'
import { MediaPlayer } from '#/components/ui/media-player/media-player'
import { MediaSurface } from '#/components/ui/media-player/media-surface'
import { PlayButton } from '#/components/ui/media-player/play-button'
import { PlaybackRate } from '#/components/ui/media-player/playback-rate'
import { Poster } from '#/components/ui/media-player/poster'
import { Timeline } from '#/components/ui/media-player/timeline'
import { VolumeControl } from '#/components/ui/media-player/volume-control'

export default function AudioPlayerDemo() {
  return (
    <div className="flex max-w-3xl min-w-0 flex-col gap-4">
      <AudioPlayer
        album="Signal studies"
        artist="Mahmoud Learns"
        artwork="/media/sample-cover.svg"
        src="/media/sample-tone.mp3"
        title="Sample tone"
      />

      <div className="flex flex-col gap-1.5">
        <p className="text-2xs font-medium tracking-wide text-fg-3 uppercase">Compact bar · revealed volume</p>
        <MediaPlayer
          className="w-full rounded-lg border-[0.5px] border-line-panel bg-panel p-2"
          defaultVolume={0.65}
          kind="audio"
          src="/media/sample-tone.mp3"
          tone="plain"
        >
          <MediaSurface />
          <div className="flex flex-col gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <Poster alt="" src="/media/sample-cover.svg" variant="tile" />
              <p className="min-w-0 flex-1 truncate text-xs font-medium text-fg-1">
                Sample tone · compact row
              </p>
              <PlayButton size="sm" />
              <VolumeControl reveal="always" />
              <PlaybackRate />
            </div>
            <Timeline />
          </div>
        </MediaPlayer>
      </div>

      <div className="grid gap-2 text-xs text-fg-3 sm:grid-cols-3">
        <div className="rounded-md border-[0.5px] border-line-chip bg-panel p-2.5">
          <p className="font-medium text-fg-2">Generated sample</p>
          <p className="mt-0.5">A 12-second sine-tone MP3 generated locally, labelled “Sample”. No network.</p>
        </div>
        <div className="rounded-md border-[0.5px] border-line-chip bg-panel p-2.5">
          <p className="font-medium text-fg-2">Volume</p>
          <p className="mt-0.5">One level-aware button toggles mute; the slider sits beside it always in audio and reveals on hover in video.</p>
        </div>
        <div className="rounded-md border-[0.5px] border-line-chip bg-panel p-2.5">
          <p className="font-medium text-fg-2">Keyboard</p>
          <p className="mt-0.5">Space/K toggles, J/L seek 10s, arrows seek or change volume, M mutes.</p>
        </div>
      </div>
    </div>
  )
}
