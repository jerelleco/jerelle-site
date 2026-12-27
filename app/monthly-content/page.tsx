import Service from '@/components/Service'
import { pages } from '@/content/pages'
import { meta } from '@/lib/meta'

const page = pages.monthly

export const metadata = meta(page.path, page.title, page.description)

export default function Page() {
  return <Service page={page} />
}
