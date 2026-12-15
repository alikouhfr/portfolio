export type ExperienceProject = {
  title: string
  note: string
  stack: Array<string>
  link?: string
  status: 'live' | 'nda' | 'cancelled'
}

export type ExperienceCopy = {
  company: string
  role: string
  scope: string
  period: string
  projects: Array<ExperienceProject>
}

export type ExperienceMeta = {
  id: string
  current: boolean
}

export type Experience = ExperienceMeta & ExperienceCopy
