
import AboutSection from '@/components/AboutSection'
import CtaSection from '@/components/CtaSection'
import HomeHero from '@/components/HomeHero'
import LatestProjectsSection from '@/components/LatestProjectsSection'
import { createClient } from '@/lib/supabase/server'

export default async function HomePage() {
  const supabase = await createClient()

  const { data: projects, error } = await supabase
    .from('projects')
    .select('id, title, slug, category, technologies, cover_image_url')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(6)

  if (error) {
    console.error('Latest projects fetch error:', error)
  }

  return (
    <div>
      <HomeHero />
      <AboutSection />
      <LatestProjectsSection projects={projects ?? []} />
      <CtaSection />
    </div>
  )
}
