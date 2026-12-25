import * as React from 'react'
import {
  ChevronRightIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  Loader2Icon,
  SparklesIcon,
} from '#/components/icons/icon'

import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Bubble, BubbleContent, BubbleGroup } from '#/components/ui/bubble'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from '#/components/ui/message'
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '#/components/ui/message-scroller'
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from '#/components/ui/trace'

interface Exchange {
  id: number
  prompt: string
  answer: string
}

const INITIAL: Exchange[] = [
  {
    id: 1,
    prompt: 'Summarise the contrast audit and name the tokens that differ.',
    answer:
      'Three tokens differ between themes: `--line-panel` and `--fg-3` are intentional, `--control-hover` is not. I opened MAH-41 with the fix.',
  },
  {
    id: 2,
    prompt: 'Make it shorter and mention the exact steps.',
    answer:
      'Done. Step 1: align `--control-hover` to gray A3. Step 2: re-run the audit in both themes. Step 3: attach the report to MAH-41.',
  },
]

function AgentAvatar() {
  return (
    <Avatar className="size-7">
      <AvatarFallback className="text-2xs">AI</AvatarFallback>
    </Avatar>
  )
}

function UserAvatar() {
  return (
    <Avatar className="size-7">
      <AvatarFallback className="text-2xs">MW</AvatarFallback>
    </Avatar>
  )
}

/** Keeps a follow-on message on the content line when the group's avatar is shown once. */
function AvatarSpacer() {
  return <span aria-hidden="true" className="w-7 shrink-0" />
}

export default function ChatDemo() {
  const [exchanges, setExchanges] = React.useState(INITIAL)
  const [draft, setDraft] = React.useState('')
  const [running, setRunning] = React.useState(false)

  function send() {
    const text = draft.trim()
    if (!text) return
    const id = Date.now()
    setRunning(true)
    setExchanges((items) => [
      ...items,
      {
        id,
        prompt: text,
        answer: `Queued: “${text}”. The agent reads the issue, checks the token table, then posts the summary here.`,
      },
    ])
    setDraft('')
    window.setTimeout(() => setRunning(false), 900)
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <SparklesIcon className="size-4 text-fg-3" />
        <h3 className="text-sm font-medium text-fg-1">Assistant</h3>
        <span className="text-2xs text-fg-3">thread with a live trace</span>
        {running ? (
          <span className="ml-auto flex items-center gap-1.5 text-2xs text-fg-3">
            <Loader2Icon className="size-3 animate-spin" /> Replying…
          </span>
        ) : (
          <span className="ml-auto text-2xs text-fg-3">3 steps · 1.5s</span>
        )}
      </div>

      <div className="h-[420px] overflow-hidden rounded-xl border-[0.5px] border-line-panel bg-background">
        <MessageScrollerProvider defaultScrollPosition="start" autoScroll={false}>
          <MessageScroller>
            <MessageScrollerViewport>
              <MessageScrollerContent className="flex flex-col gap-5 p-4">
                <MessageScrollerItem>
                  {/* One sender group: the avatar appears on the first message
                      only and stays on that bubble's first line. */}
                  <MessageGroup>
                    <Message align="start">
                      <MessageAvatar><AgentAvatar /></MessageAvatar>
                      <MessageContent>
                        <MessageHeader>Assistant · just now</MessageHeader>
                        <Trace>
                          <TraceLine>
                            <TraceIcon><CircleCheckIcon className="text-success" /></TraceIcon>
                            <TraceTitle>Read MAH-41 and its comments</TraceTitle>
                            <TraceDescription>0.4s</TraceDescription>
                          </TraceLine>
                          <TraceLine>
                            <TraceIcon><CircleCheckIcon className="text-success" /></TraceIcon>
                            <TraceTitle>Compared the light and dark token tables</TraceTitle>
                            <TraceDescription>1.1s</TraceDescription>
                          </TraceLine>
                          <TraceCollapsible>
                            <TraceLine>
                              <TraceIcon><Loader2Icon className="animate-spin" /></TraceIcon>
                              <TraceCollapsibleTrigger className="flex items-center gap-1 text-left text-fg-3">
                                <TraceTitle>Drafting the reply</TraceTitle>
                                <ChevronRightIcon className="size-3" />
                              </TraceCollapsibleTrigger>
                              <TraceDescription>running</TraceDescription>
                            </TraceLine>
                            <TraceCollapsibleContent>
                              <div className="pl-6 text-xs text-fg-4">
                                Compare the dark and light tables first
                              </div>
                            </TraceCollapsibleContent>
                          </TraceCollapsible>
                          <TraceLine status="pending">
                            <TraceIcon><CircleDashedIcon /></TraceIcon>
                            <TraceTitle>Post the summary to the thread</TraceTitle>
                          </TraceLine>
                        </Trace>
                      </MessageContent>
                    </Message>
                    <Message align="start">
                      <AvatarSpacer />
                      <MessageContent>
                        <BubbleGroup>
                          <Bubble variant="outline">
                            <BubbleContent>
                              Three tokens differ between the themes. I drafted a
                              reply for MAH-41; review it before posting.
                            </BubbleContent>
                          </Bubble>
                          <Bubble variant="ghost">
                            <BubbleContent>
                              <button
                                type="button"
                                className="text-left text-sm font-medium text-fg-1"
                                onClick={() =>
                                  setExchanges((items) => [
                                    ...items,
                                    {
                                      id: Date.now(),
                                      prompt: 'Post the drafted reply',
                                      answer: 'Posted to MAH-41. Three reviewers were notified.',
                                    },
                                  ])
                                }
                              >
                                Post the drafted reply
                              </button>
                            </BubbleContent>
                          </Bubble>
                        </BubbleGroup>
                        <MessageFooter>{exchanges.length} exchanges · 2 suggested actions</MessageFooter>
                      </MessageContent>
                    </Message>
                  </MessageGroup>
                </MessageScrollerItem>

                {exchanges.map((exchange) => (
                  <MessageScrollerItem key={exchange.id}>
                    <MessageGroup>
                      <Message align="end">
                        <MessageAvatar><UserAvatar /></MessageAvatar>
                        <MessageContent>
                          <MessageHeader>Mahmoud · now</MessageHeader>
                          <Bubble align="end" variant="secondary">
                            <BubbleContent>{exchange.prompt}</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                      <Message align="start">
                        <MessageAvatar><AgentAvatar /></MessageAvatar>
                        <MessageContent>
                          <MessageHeader>Assistant</MessageHeader>
                          <Bubble variant="tinted">
                            <BubbleContent>{exchange.answer}</BubbleContent>
                          </Bubble>
                          <MessageFooter>Trace kept above · 3 steps</MessageFooter>
                        </MessageContent>
                      </Message>
                    </MessageGroup>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      </div>

      <div className="flex items-center gap-2">
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') send()
          }}
          placeholder="Ask about an issue, a project or the theme…"
          aria-label="Ask the agent"
          className="h-control"
        />
        <Button size="sm" disabled={!draft.trim()} onClick={send}>
          Send
        </Button>
      </div>
      <p className="text-xs text-fg-3" role="status">
        {draft
          ? 'Enter sends the message; the trace stays above the reply.'
          : 'Try a prompt: the thread appends a user bubble and an agent reply.'}
      </p>
    </div>
  )
}
