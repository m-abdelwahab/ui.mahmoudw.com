import * as React from 'react'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '#/components/ui/toggle-group'
import {
  TweetCard,
  TweetCardNotFound,
  TweetCardSkeleton,
} from '#/components/ui/tweet-card'
import { MAHMOUD_TWEETS } from '#/demo/tweets'

type ViewState = 'ready' | 'loading' | 'not-found' | 'compact'

export default function TweetCardDemo() {
  const [view, setView] = React.useState<ViewState>('ready')
  const [copied, setCopied] = React.useState('')
  const post = MAHMOUD_TWEETS[0]
  const compact = MAHMOUD_TWEETS[1]

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-medium text-fg-1">Posts from the feed</h3>
          <p className="text-2xs text-fg-3">
            Sample data · rendered locally · no network
          </p>
        </div>
        <ToggleGroup
          aria-label="Card state"
          size="sm"
          spacing={0}
          value={[view]}
          onValueChange={(next) => {
            const picked = (next as ViewState[])[0]
            if (picked) setView(picked)
          }}
        >
          <ToggleGroupItem value="ready">Ready</ToggleGroupItem>
          <ToggleGroupItem value="loading">Loading</ToggleGroupItem>
          <ToggleGroupItem value="not-found">Not found</ToggleGroupItem>
          <ToggleGroupItem value="compact">Compact</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="grid grid-cols-1 items-start gap-3 xl:grid-cols-[minmax(0,590px)_minmax(0,1fr)]">
        <div className="min-w-0">
          {view === 'loading' ? (
            <TweetCardSkeleton />
          ) : view === 'not-found' ? (
            <TweetCardNotFound />
          ) : view === 'compact' ? (
            <TweetCard
              post={compact}
              showDate={false}
              showLikeButton={false}
              showCopyLink={false}
              onCopyLink={(url) => setCopied(url)}
            />
          ) : (
            <TweetCard
              post={post}
              onCopyLink={(url) => setCopied(url)}
            />
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <div className="rounded-lg border-[0.5px] border-line-chip p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-fg-1">
                Anatomy
              </span>
              <Badge variant="secondary" size="sm">
                {post.author.verified ? 'Verified' : 'Standard'}
              </Badge>
            </div>
            <dl className="mt-2 flex flex-col gap-1 text-2xs">
              {[
                ['Author', `${post.author.name} @${post.author.handle}`],
                ['Text', 'links, mentions, hashtags tokenised inline'],
                ['Media', 'one wide local image'],
                ['Quote', 'nested author, copy and timestamp'],
                ['Metrics', 'replies, reposts, likes, views'],
                ['Actions', 'like toggle and copy link'],
              ].map(([term, detail]) => (
                <div key={term} className="flex gap-2">
                  <dt className="w-16 shrink-0 text-fg-3">{term}</dt>
                  <dd className="min-w-0 text-fg-2">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-lg border-[0.5px] border-line-chip p-3">
            <p className="text-xs font-medium text-fg-1">Compact variant</p>
            <p className="mt-0.5 text-2xs text-fg-3">
              Same card with date, like and copy actions hidden; two square
              images.
            </p>
            <TweetCard
              className="mt-2"
              post={compact}
              showDate={false}
              showLikeButton={false}
              showCopyLink={false}
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <Button
              size="xs"
              variant="ghost"
              onClick={() => {
                setView('loading')
                window.setTimeout(() => setView('ready'), 900)
              }}
            >
              Replay loading
            </Button>
            <span className="text-2xs text-fg-3" role="status">
              {copied ? `Copied ${copied}` : 'Like and copy-link update in place.'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
