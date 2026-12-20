export type SocialIcon = 'instagram' | 'github' | 'tiktok' | 'youtube' | 'email'

export interface Social {
  name: string
  handle: string
  /** null = placeholder — fill in the real URL, the UI marks it as "soon" until then. */
  href: string | null
  icon: SocialIcon
}

export const socials: Social[] = [
  {
    name: 'Instagram',
    handle: '@josh.shipped',
    href: 'https://www.instagram.com/josh.shipped/',
    icon: 'instagram',
  },
  {
    name: 'GitHub',
    handle: 'github.com/…',
    href: 'https://github.com/joshshipped',
    icon: 'github',
  },
  {
    name: 'TikTok',
    handle: '@josh.shipped',
    href: 'https://www.tiktok.com/@josh.shipped',
    icon: 'tiktok',
  },
  {
    name: 'YouTube',
    handle: '@josh.shipped',
    href: 'https://www.youtube.com/@josh.shipped',
    icon: 'youtube',
  },
  {
    name: 'Email',
    handle: 'hello@…',
    href: 'mailto:hello.joshshipped@gmail.com',
    icon: 'email',
  },
]
