import { caseStudies } from '../data/caseStudies'
import { insights, insightCategories } from '../data/insights'
import { verticals } from '../data/verticals'

export const findVertical = (id) => verticals.find((vertical) => vertical.id === id)

export const findCaseStudy = (id) => caseStudies.find((study) => study.id === id)

export const findInsight = (id) => insights.find((article) => article.id === id)

export const findInsightCategory = (id) =>
  insightCategories.find((category) => category.id === id)

export const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const enquiryHref = (topic) =>
  `/contact?topic=${encodeURIComponent(topic)}`
