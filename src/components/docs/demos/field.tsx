import * as React from 'react'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import { Switch } from '#/components/ui/switch'
import { Button } from '#/components/ui/button'

export default function FieldDemo() {
  const [url, setUrl] = React.useState('atlas')
  const [email, setEmail] = React.useState('mahmoud@')
  const [comments, setComments] = React.useState(true)

  const urlInvalid = url.length > 0 && !/^[a-z0-9-]+$/.test(url)
  const emailInvalid = email.length > 0 && !email.includes('.')

  return (
    <div className="flex flex-col gap-4">
      <Field data-invalid={urlInvalid || undefined}>
        <FieldLabel htmlFor="workspace-url">Workspace URL</FieldLabel>
        <Input
          id="workspace-url"
          value={url}
          aria-invalid={urlInvalid || undefined}
          onChange={(event) => setUrl(event.target.value)}
        />
        {urlInvalid ? (
          <FieldError>Lowercase letters, numbers and hyphens only.</FieldError>
        ) : (
          <FieldDescription>mahmoudw.com/{url || 'workspace'}</FieldDescription>
        )}
      </Field>

      <Field data-invalid={emailInvalid || undefined}>
        <FieldLabel htmlFor="workspace-email">Notification email</FieldLabel>
        <Input
          id="workspace-email"
          type="email"
          value={email}
          aria-invalid={emailInvalid || undefined}
          onChange={(event) => setEmail(event.target.value)}
        />
        {emailInvalid ? (
          <FieldError>Enter a full email address.</FieldError>
        ) : (
          <FieldDescription>Digests and mentions are sent here.</FieldDescription>
        )}
      </Field>

      <FieldSet>
        <FieldLegend>Notifications</FieldLegend>
        <FieldDescription>Choose what reaches your inbox.</FieldDescription>
        <FieldGroup>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Comments and mentions</FieldTitle>
              <FieldDescription>When someone replies to your issue.</FieldDescription>
            </FieldContent>
            <Switch
              checked={comments}
              onCheckedChange={setComments}
              aria-label="Comments and mentions"
            />
          </Field>
          <FieldSeparator>or</FieldSeparator>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Weekly digest</FieldTitle>
              <FieldDescription>One summary each Monday at 9am.</FieldDescription>
            </FieldContent>
            <Switch aria-label="Weekly digest" />
          </Field>
        </FieldGroup>
      </FieldSet>

      <Field orientation="horizontal" data-disabled>
        <FieldContent>
          <FieldTitle>Workspace domain</FieldTitle>
          <FieldDescription>Set by your admin and cannot be changed.</FieldDescription>
        </FieldContent>
        <Input defaultValue="mahmoudw.com" disabled aria-label="Workspace domain" className="w-36" />
      </Field>

      <div className="flex items-center gap-1.5">
        <Button size="sm" disabled={urlInvalid || emailInvalid}>
          Save changes
        </Button>
        <Button variant="ghost" size="sm">
          Cancel
        </Button>
        <span className="text-xs text-fg-3" role="status">
          {urlInvalid || emailInvalid ? 'Fix the highlighted field.' : 'All fields valid.'}
        </span>
      </div>
    </div>
  )
}
