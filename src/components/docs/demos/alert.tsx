import * as React from 'react'

import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
} from '#/components/icons/icon'
import { Alert, AlertAction, AlertDescription, AlertTitle } from '#/components/ui/alert'
import { Button } from '#/components/ui/button'

export default function AlertDemo() {
  const [last, setLast] = React.useState('All four variants, one action each.')

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-fg-1">Workspace notices</h3>
        <span className="text-2xs text-fg-3">default · success · warning · destructive</span>
      </div>

      <Alert>
        <InfoIcon />
        <AlertTitle>Maintenance window</AlertTitle>
        <AlertDescription>Sync pauses tonight 02:00–03:00 UTC. Nothing is lost.</AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline" onClick={() => setLast('Opened the maintenance schedule')}>
            Schedule
          </Button>
        </AlertAction>
      </Alert>

      <Alert variant="success">
        <CircleCheckIcon />
        <AlertTitle>Deployment live</AlertTitle>
        <AlertDescription>v4.2 is serving 100% of traffic in all regions.</AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline" onClick={() => setLast('Opened the deployment report')}>
            Report
          </Button>
        </AlertAction>
      </Alert>

      <Alert variant="warning">
        <TriangleAlertIcon />
        <AlertTitle>Approaching the seat limit</AlertTitle>
        <AlertDescription>42 of 45 seats are in use. Review inactive members.</AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline" onClick={() => setLast('Opened member review')}>
            Review
          </Button>
        </AlertAction>
      </Alert>

      <Alert variant="destructive">
        <CircleAlertIcon />
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>The card ending 4242 was declined. Billing pauses in 3 days.</AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline" onClick={() => setLast('Opened billing settings')}>
            Billing
          </Button>
        </AlertAction>
      </Alert>

      <p className="text-xs text-fg-3" role="status">
        {last}
      </p>
    </div>
  )
}
