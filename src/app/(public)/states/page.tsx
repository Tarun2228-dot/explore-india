import { Metadata } from 'next'
import { prisma } from '@/lib/db/prisma'
import { StatesList } from './StatesList'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'States & Union Territories',
  description: 'Explore all 36 states and union territories of India. Discover destinations, plan trips, and uncover hidden gems in every region.',
}

async function getStates() {
  return prisma.state.findMany({
    where: { country: { code: 'IN' } },
    include: {
      _count: { select: { destinations: true, districts: true } },
    },
    orderBy: [{ isLaunched: 'desc' }, { sortOrder: 'asc' }, { name: 'asc' }],
  })
}

export default async function StatesPage() {
  const states = await getStates()
  return <StatesList states={states} />
}