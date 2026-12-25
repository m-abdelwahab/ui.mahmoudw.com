import * as React from 'react'
import {
  BookOpenIcon,
  Building2Icon,
  FileTextIcon,
  LayersIcon,
  LifeBuoyIcon,
  SparklesIcon,
  TargetIcon,
} from '#/components/icons/icon'

import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '#/components/ui/navigation-menu'

const PRODUCT = [
  { label: 'Issues', icon: <TargetIcon />, hint: 'Plan and track the work' },
  { label: 'Projects', icon: <LayersIcon />, hint: 'Group issues into cycles' },
  { label: 'Documents', icon: <FileTextIcon />, hint: 'Write specs beside the work' },
]

const RESOURCES = [
  { label: 'Docs', icon: <BookOpenIcon />, hint: 'Guides and reference' },
  { label: 'Changelog', icon: <SparklesIcon />, hint: 'What shipped this week' },
  { label: 'Support', icon: <LifeBuoyIcon />, hint: 'Talk to a human' },
]

export default function NavMenuDemo() {
  const [last, setLast] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1.5 rounded-lg border-[0.5px] border-line-chip bg-window p-2">
        <div className="flex items-center gap-2">
          <span className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-fg-1">
            <span className="grid size-5 shrink-0 place-items-center rounded-xs bg-primary text-[10px] font-semibold text-primary-foreground">
              M
            </span>
            <span className="truncate">mahmoudw</span>
          </span>
          <Button variant="ghost" size="xs" className="ml-auto">Sign in</Button>
          <Button size="xs">Get started</Button>
        </div>
        <NavigationMenu className="max-w-full">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Product</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="flex w-[300px] flex-col gap-0.5 p-1">
                  {PRODUCT.map((item) => (
                    <NavigationMenuLink
                      key={item.label}
                      href="#nav-menu"
                      onClick={() => setLast(item.label)}
                      className="flex items-start gap-2"
                    >
                      <span className="mt-0.5 text-fg-3 [&_svg]:size-4">{item.icon}</span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-fg-1">{item.label}</span>
                        <span className="block text-2xs text-fg-3">{item.hint}</span>
                      </span>
                    </NavigationMenuLink>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="flex w-[300px] flex-col gap-0.5 p-1">
                  {RESOURCES.map((item) => (
                    <NavigationMenuLink
                      key={item.label}
                      href="#nav-menu"
                      onClick={() => setLast(item.label)}
                      className="flex items-start gap-2"
                    >
                      <span className="mt-0.5 text-fg-3 [&_svg]:size-4">{item.icon}</span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-fg-1">{item.label}</span>
                        <span className="block text-2xs text-fg-3">{item.hint}</span>
                      </span>
                    </NavigationMenuLink>
                  ))}
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Company</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="flex w-[280px] flex-col gap-0.5 p-1">
                  <NavigationMenuLink
                    href="#nav-menu"
                    onClick={() => setLast('About')}
                    className="flex items-start gap-2"
                  >
                    <span className="mt-0.5 text-fg-3 [&_svg]:size-4"><Building2Icon /></span>
                    <span>
                      <span className="block text-xs font-medium text-fg-1">About</span>
                      <span className="block text-2xs text-fg-3">A small studio for the web</span>
                    </span>
                  </NavigationMenuLink>
                  <NavigationMenuLink
                    href="#nav-menu"
                    onClick={() => setLast('Careers')}
                    className="flex items-start gap-2"
                  >
                    <span className="mt-0.5 text-fg-3 [&_svg]:size-4"><LifeBuoyIcon /></span>
                    <span>
                      <span className="block text-xs font-medium text-fg-1">Careers</span>
                      <span className="block text-2xs text-fg-3">Two open roles</span>
                    </span>
                  </NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border-[0.5px] border-line-chip p-2">
        <span className="text-2xs text-fg-3">Panel rows</span>
        <Badge variant="outline" size="sm">12 links</Badge>
        <Badge variant="secondary" size="sm">3 panels</Badge>
        <span className="ml-auto text-2xs text-fg-3">Hover or arrow into a trigger</span>
      </div>

      <p className="text-xs text-fg-3" role="status">
        {last ? `Opened: ${last}` : 'Hover a trigger; the viewport panel follows the pointer.'}
      </p>
    </div>
  )
}
