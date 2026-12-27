export default function People() {
  return (
    <section className="people" id="people">
      <div className="faces">
        <figure className="person"><img src="/people/danielle.webp" alt="Danielle McPherson" loading="lazy" /><figcaption><h2>Danielle</h2><p>Runs the projects and keeps everything behind the scenes together. Works the shoots with Jeremy, takes the photos on many of them, and is a whiz at video as well.</p></figcaption></figure>
        <figure className="person"><img src="/people/jeremy.webp" alt="Jeremy McPherson" loading="lazy" /><figcaption><h2>Jeremy</h2><p>Based in Lethbridge. Works with people who&apos;d rather have a real conversation than sit through a pitch deck.</p></figcaption></figure>
      </div>
      <div className="onset">
        <img src="/people/danielle-camera.webp" alt="Danielle taking photos" loading="lazy" />
        <img src="/people/jeremy-camera.webp" alt="Jeremy filming a parade" loading="lazy" />
      </div>
    </section>
  )
}
