
import AboutSection from '@/components/AboutSection'
import CtaSection from '@/components/CtaSection'
import HomeHero from '@/components/HomeHero'
import LatestProjectsSection from '@/components/LatestProjectsSection'
import ProcessSection from '@/components/ProcessSection'
import ToolsSection from '@/components/ToolsSection'
import WhatIDoSection from '@/components/WhatIDoSection'
import { createClient } from '@/lib/supabase/server'

export default async function HomePage() {
  const supabase = await createClient()

  const { data: projects, error } = await supabase
    .from('projects')
    .select(
      'id, title, slug, category, short_description, technologies, cover_image_url'
    )
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(6)

  if (error) console.error('Latest projects fetch error:', error)

  const publishedProjects = projects ?? []

  return (
    <div>
      <HomeHero projects={publishedProjects.slice(0, 3)} />

      <AboutSection />

      <WhatIDoSection />

      <ProcessSection />

      <ToolsSection />

      <LatestProjectsSection projects={publishedProjects} />

      <CtaSection />
    </div>
  )
}
