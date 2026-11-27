import type { Illustration } from '../components/landing/ProductIllustrations'

type ProductCard = {
  title: string
  description: string
  preview: Illustration
}

export const features: ProductCard[] = [
  {
    preview: 'inbox',
    title: 'Every conversation, together',
    description: 'Shared inbox and customer notes',
  },
  {
    preview: 'pulse',
    title: 'See what is moving',
    description: 'Team activity at a glance',
  },
  {
    preview: 'workflow',
    title: 'Less busywork, more progress',
    description: 'Simple, repeatable workflows',
  },
  {
    preview: 'reminder',
    title: 'Thoughtful reminders',
    description: 'Follow-ups at the right time',
  },
  {
    preview: 'ownership',
    title: 'Confidence by default',
    description: 'Clear team ownership and assignments',
  },
  {
    preview: 'customer',
    title: 'A workspace that feels clear',
    description: 'Customer relationships in one view',
  },
]

export const steps: (ProductCard & { number: string })[] = [
  {
    number: '01',
    preview: 'invite',
    title: 'Bring your people in',
    description: 'Invite teammates to a shared workspace.',
  },
  {
    number: '02',
    preview: 'handoff',
    title: 'Make the work visible',
    description: 'Capture conversations and assign the next step.',
  },
  {
    number: '03',
    preview: 'progress',
    title: 'Move forward together',
    description: 'Track progress and close the loop on follow-ups.',
  },
]

export const plans = [
  {
    name: 'Essentials',
    price: '$19',
    detail: '/ seat / month',
    description: 'A thoughtful home base for a small, close-knit team.',
    features: ['Shared customer workspace', 'Core activity overview', 'Email support'],
    cta: 'Choose Essentials',
  },
  {
    name: 'Growth',
    price: '$39',
    detail: '/ seat / month',
    description: 'More visibility and room to grow across your whole team.',
    features: ['Everything in Essentials', 'Team insights and workflows', 'Priority support'],
    cta: 'Choose Growth',
    featured: true,
  },
  {
    name: 'Scale',
    price: 'Let’s talk',
    detail: '',
    description: 'Flexible guidance and controls for complex operations.',
    features: ['Everything in Growth', 'Custom onboarding', 'Dedicated success partner'],
    cta: 'Talk to our team',
  },
]

export const testimonials = [
  {
    quote: 'Northstar gave our team a shared picture of every relationship. We spend less time catching up and more time being useful.',
    name: 'Maya Chen',
    role: 'Customer Success Lead, Acme Studio',
  },
  {
    quote: 'The calmest part of my day is opening a workspace that already tells me what matters and who is taking care of it.',
    name: 'Elliot James',
    role: 'Operations Director',
  },
  {
    quote: 'We finally have a routine that scales with the team without making our customer conversations feel like a process.',
    name: 'Samira Patel',
    role: 'Founder',
  },
]

export const faqs = [
  {
    question: 'What is Northstar?',
    answer: 'Northstar is a customer operations workspace concept that brings conversations, ownership, and team activity into one clear view.',
  },
  {
    question: 'Can I try it before choosing a plan?',
    answer: 'Use “See Northstar in action” to explore the dashboard preview, or choose “Get a demo” to try the demo request form.',
  },
  {
    question: 'Can I change my plan later?',
    answer: 'Each plan has its own inquiry form. If you’re comparing plans or have a question about seats, use “Talk to us” below.',
  },
  {
    question: 'Is my team’s data secure?',
    answer: 'The dashboard preview uses sample data. Forms save sample submissions in this browser. Use sample details when trying them.',
  },
]
