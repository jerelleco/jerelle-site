import '../site.css'
import Clip from '@/components/Clip'
import Foot from '@/components/Foot'
import Mustache from '@/components/Mustache'
import Top from '@/components/Top'
import Ways from '@/components/Ways'
import { meta } from '@/lib/meta'

export const metadata = meta('/contact', 'Contact Jerelle.co | Video & Photography, Lethbridge', 'Book a call with Jeremy and Danielle, or reach us at 306 515-1774 or hello@jerelle.co. Video production and photography in Lethbridge, Alberta.')

// shortcut: no form, because nothing on this site can send mail yet. Add one once there is a mail service and an address for it.
export default function Contact() {
  return (
    <div className="j">
      <Top />
      <main>
        <div className="lead short"><Clip name="silverside" /></div>
        <section className="contact" id="contact">
          <h1>Tell us what’s going on.</h1>
          <p>Maybe you’re trying to hire, or you want more of the right customers. We’ll tell you honestly if we can help. No pitch, no pressure.</p>
          <Ways />
          <p>Lethbridge, AB. We work all over southern Alberta.</p>
        </section>
      </main>
      <Foot />
      <Mustache />
    </div>
  )
}
