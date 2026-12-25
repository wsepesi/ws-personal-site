import SiteBase from "@/components/SiteBase"
import { fullName } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"
import WorkContent from './work-content'

export const metadata = pageMetadata({
  title: 'Work Experience',
  description: `${fullName}'s professional experience.`,
  path: '/about/work',
  keywords: ['William Sepesi work experience', 'Microsoft ML engineer', 'Square software engineer', 'Therap Services AI', 'ML engineering career', 'AI research positions'],
})

export default function Work() {
  return (
    <SiteBase title="Work" description={`${fullName}'s personal website work history page.`}>
      <WorkContent />
    </SiteBase>
  )
}
