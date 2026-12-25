import * as React from 'react'
import { CircleCheckIcon } from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '#/components/ui/input-otp'

function SixSlots() {
  return (
    <>
      <InputOTPGroup>
        {[0, 1, 2].map((index) => (
          <InputOTPSlot key={index} index={index} />
        ))}
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        {[3, 4, 5].map((index) => (
          <InputOTPSlot key={index} index={index} />
        ))}
      </InputOTPGroup>
    </>
  )
}

export default function OtpDemo() {
  const [value, setValue] = React.useState('204')
  const [verified, setVerified] = React.useState(false)
  const [resends, setResends] = React.useState(0)
  const complete = value.length === 6

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <CircleCheckIcon className="size-4 text-fg-2" />
        <div>
          <p className="text-xs font-medium text-fg-1">Verify your sign-in</p>
          <p className="text-2xs text-fg-3">Code sent to mahmoud@mahmoudw.com</p>
        </div>
        {verified ? <Badge variant="secondary" size="sm">Verified</Badge> : null}
      </div>

      <InputOTP
        maxLength={6}
        value={value}
        onChange={(next) => {
          setValue(next)
          if (next.length < 6) setVerified(false)
        }}
        pattern="[0-9]*"
        aria-label="Verification code"
      >
        <SixSlots />
      </InputOTP>

      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          disabled={!complete || verified}
          onClick={() => setVerified(true)}
        >
          {verified ? 'Verified' : 'Verify code'}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setValue('')
            setResends((count) => count + 1)
          }}
        >
          Resend code{resends ? ` (${resends})` : ''}
        </Button>
        <span className="text-xs text-fg-3" role="status">
          {verified
            ? 'Code accepted. Continue to the workspace.'
            : `${value.length} of 6 digits`}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t-[0.5px] border-line-panel pt-2 text-2xs text-fg-3">
        <span className="flex items-center gap-1.5">
          4 digits
          <InputOTP maxLength={4} value="4821" aria-label="Four digit code">
            <InputOTPGroup>
              {[0, 1, 2, 3].map((index) => (
                <InputOTPSlot key={index} index={index} />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </span>
        <span className="flex items-center gap-1.5">
          disabled
          <InputOTP maxLength={6} value="123456" disabled aria-label="Disabled code">
            <SixSlots />
          </InputOTP>
        </span>
      </div>

      <p className="text-xs text-fg-3">
        One hidden input behind six slots; paste fills every box, Backspace walks
        back, and the caret sits in the active slot.
      </p>
    </div>
  )
}
