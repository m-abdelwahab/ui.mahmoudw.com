/**
 * Neutral sample data for component demos in the docs and design system.
 * Small, fictional and product-agnostic: a company, a few people, a deal
 * pipeline and a video queue. Keep it that way — demos should read like a real
 * product without borrowing another product's vocabulary.
 */

export interface SampleCompany {
  id: string
  name: string
  domain: string
}

export interface SamplePerson {
  id: string
  name: string
  role: string
  email: string
}

export interface SampleDeal {
  id: string
  name: string
  stage: 'Lead' | 'Pitched' | 'Negotiating' | 'Won' | 'Lost'
  valueUsd: number
}

export interface SampleVideo {
  id: string
  title: string
  stage: 'Idea' | 'Scripting' | 'Recording' | 'Editing' | 'Scheduled' | 'Published'
  publishDate: string
}

export const companies: SampleCompany[] = [
  { id: 'northwind', name: 'Northwind Studio', domain: 'northwind.studio' },
  { id: 'querykit', name: 'Querykit', domain: 'querykit.dev' },
  { id: 'formwell', name: 'Formwell', domain: 'formwell.co' },
  { id: 'typelane', name: 'Typelane', domain: 'typelane.io' },
]

export const people: SamplePerson[] = [
  { id: 'amara', name: 'Amara Okafor', role: 'Producer', email: 'amara@northwind.studio' },
  { id: 'jonas', name: 'Jonas Weber', role: 'Editor', email: 'jonas@northwind.studio' },
  { id: 'mei', name: 'Mei Chen', role: 'Designer', email: 'mei@querykit.dev' },
  { id: 'ravi', name: 'Ravi Patel', role: 'Engineer', email: 'ravi@querykit.dev' },
  { id: 'sofia', name: 'Sofia Rossi', role: 'Researcher', email: 'sofia@formwell.co' },
  { id: 'tomas', name: 'Tomas Novak', role: 'Writer', email: 'tomas@typelane.io' },
]

export const deals: SampleDeal[] = [
  { id: 'd-spring', name: 'Spring campaign', stage: 'Negotiating', valueUsd: 24000 },
  { id: 'd-launch', name: 'Launch film', stage: 'Won', valueUsd: 38000 },
  { id: 'd-docs', name: 'Docs refresh', stage: 'Pitched', valueUsd: 12000 },
  { id: 'd-series', name: 'Series pilot', stage: 'Lead', valueUsd: 9000 },
  { id: 'd-archive', name: 'Archive cleanup', stage: 'Lost', valueUsd: 4000 },
]

export const videoProduction: { entries: SampleVideo[] } = {
  entries: [
    { id: 'v-01', title: 'Cutting room tour', stage: 'Editing', publishDate: '12 Dec' },
    { id: 'v-02', title: 'Three lighting setups', stage: 'Recording', publishDate: '18 Dec' },
    { id: 'v-03', title: 'Colour grading basics', stage: 'Scripting', publishDate: '04 Jan' },
    { id: 'v-04', title: 'Field audio checklist', stage: 'Published', publishDate: '28 Nov' },
  ],
}
