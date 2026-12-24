
import { createClient } from '@/lib/supabase/server'
import PortfolioCards from '@/portfolioComponents/PortfolioCards'
import PortfolioHeroSection from '@/portfolioComponents/PortfolioHeroSection'

export default async function PortfolioPage() {
  const supabase = await createClient()

  const { data: projects, error } = await supabase
    .from('projects')
    .select(
  'id, title, slug, category, technologies, cover_image_url, client_name, client_country'
)
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Portfolio projects fetch error:', error)
  }

  const publishedProjects = projects ?? []

  // Count unique clients
  const uniqueClients = new Set(
    publishedProjects
      .map((project) => project.client_name?.trim().toLowerCase())
      .filter((client): client is string => Boolean(client))
  )

  // Count unique technologies
  const uniqueTechnologies = new Set(
    publishedProjects.flatMap((project) =>
      Array.isArray(project.technologies)
        ? project.technologies
            .filter(
              (technology): technology is string =>
                typeof technology === 'string' && technology.trim() !== ''
            )
            .map((technology) => technology.trim().toLowerCase())
        : []
    )
  )

  // Count unique countries
const uniqueCountries = new Set(
  publishedProjects
    .map((project) => project.client_country?.trim().toLowerCase())
    .filter((country): country is string => Boolean(country))
)

 const stats = {
  projectsCompleted: publishedProjects.length,
  clientsWorkedWith: uniqueClients.size,
  technologiesUsed: uniqueTechnologies.size,
  countriesReached: uniqueCountries.size,
}

  return (
    <div>
      <PortfolioHeroSection stats={stats} />
      <PortfolioCards projects={publishedProjects} />
    </div>
  )
}
