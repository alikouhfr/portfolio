import type { Dictionary } from '@/types/content'
import type { ServiceLink } from '@/types/props'

export const buildSectionLinks = (dict: Dictionary): Array<ServiceLink> => [
  { id: 'capabilities', label: dict.nav.capabilities },
  { id: 'work', label: dict.nav.work },
  { id: 'experience', label: dict.nav.experience },
  { id: 'lab', label: dict.nav.lab },
  { id: 'approach', label: dict.nav.approach },
  { id: 'contact', label: dict.nav.contact },
]
