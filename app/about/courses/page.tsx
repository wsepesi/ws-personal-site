import SiteBase from "@/components/SiteBase"
import { fullName } from "@/lib/content"
import { pageMetadata } from "@/lib/metadata"
import CoursesContent from './courses-content'

export const metadata = pageMetadata({
  title: 'Coursework',
  description: `${fullName}'s academic coursework at Washington University - computer science and mathematics double major.`,
  path: '/about/courses',
  keywords: ['William Sepesi education', 'Washington University coursework', 'computer science major', 'mathematics major', 'machine learning courses', 'algorithms', 'real analysis'],
})

export default function Courses() {
  return (
    <SiteBase title="Coursework" description={`${fullName}'s personal website coursework page.`}>
      <CoursesContent />
    </SiteBase>
  )
}
