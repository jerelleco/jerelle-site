// The four service pages. `service` is the id in content/services, `work` names tiles from content/projects.
export type ServicePage = {
  path: string; service: string; title: string; description: string; clip: string
  h1: string; intro: string; heading: string; kinds: { name: string; line: string }[]; work: string[]
}

export const pages = {
  video: {
    path: '/video-production', service: 'video-production', clip: 'bosnak',
    title: 'Video Production in Lethbridge | Jerelle.co',
    description: 'Jeremy and Danielle film brand stories, commercials and customer interviews for businesses in Lethbridge and southern Alberta. See the work and starting prices.',
    h1: 'Video production in Lethbridge',
    intro: 'Before we talk about cameras, we ask what you need. Maybe you can’t find good people. Maybe nobody knows what you do. We look for the story that helps with that, and then we film it.',
    heading: 'Stories worth filming',
    kinds: [
      { name: 'Why they work for you', line: 'What their last job was like, what made them pick you and what they’ve done since. Show it to the people you want to hire.' },
      { name: 'How you started', line: 'Who opened the doors, what you stand for and who you’re there to help. It gives a customer a reason to call you first.' },
      { name: 'Someone you helped', line: 'Your customer explains what was wrong and what you did about it, in their own words.' },
      { name: 'The commercial', line: 'We pitch you ideas, storyboard the one you pick and film it. That’s how KB Heating’s Disney+ ad got made.' },
    ],
    work: ['Bosnak Welding', 'KB Heating & Air Conditioning', 'Genica Custom Builders', 'Silverside Industries', 'AirTech Heating & Air Conditioning'],
  },
  photo: {
    path: '/photography', service: 'commercial-photography', clip: 'cedar',
    title: 'Branding & Lifestyle Photography in Lethbridge | Jerelle.co',
    description: 'Branding photos, brand shots, lifestyle and product photography for businesses in Lethbridge and southern Alberta, by Danielle and Jeremy McPherson.',
    h1: 'Branding and lifestyle photography in Lethbridge',
    intro: 'Your photos tell people who you are before you get to say a word. So we photograph your real people doing the real work, in the place where you do it.',
    heading: 'What we photograph',
    kinds: [
      { name: 'Brand shots', line: 'You and your team on the job, for your website, your ads and your next hiring post.' },
      { name: 'Lifestyle', line: 'Your product in a real room with people using it, so a customer can picture it in theirs.' },
      { name: 'Products and food', line: 'Your products deserve better than iPhone pics on a white bedsheet.' },
      { name: 'Buildings', line: 'The place you built, or the place you work, in good light.' },
    ],
    work: ['All Things Cedar', 'Taro Noodle House', 'BMO Centre, Calgary'],
  },
  events: {
    path: '/events', service: 'event-coverage', clip: 'ywca',
    title: 'Event Photography & Video in Lethbridge | Jerelle.co',
    description: 'Photo and video for galas, fundraisers, tournaments and conventions in Lethbridge and across Alberta. See the YWCA Gala, HALO Gala and Game Con Canada.',
    h1: 'Event photography and video in Lethbridge',
    intro: 'You put months into planning it, and it’s over in a night. We film the room while it’s full, and we get the story of why everyone showed up.',
    heading: 'What we cover',
    kinds: [
      { name: 'Galas and fundraisers', line: 'Who the money helps is the story. We make sure it’s in the film along with the nice dresses.' },
      { name: 'Conventions', line: 'Guests, crowds and the people behind the tables. Files you can use to sell next year.' },
      { name: 'Tournaments', line: 'The good shots, the bad ones and the reason you’re all out there.' },
    ],
    work: ['HALO Gala 2026', 'YWCA Gala 2026', 'Slow Your Roll Golf Tournament', 'Game Con Canada'],
  },
  monthly: {
    path: '/monthly-content', service: 'social-content-creation', clip: 'hero',
    title: 'Monthly Video & Photo Content in Lethbridge | Jerelle.co',
    description: 'Jeremy and Danielle come out every month, film and photograph what is going on at your business, and hand you files that are ready to post.',
    h1: 'Monthly video and photos for your business',
    intro: 'You know you should be posting more. One video can’t tell people everything about you, so we come back every month and tell them a bit more.',
    heading: 'What we film month to month',
    kinds: [
      { name: 'Your people', line: 'Who answers the phone, who fixes the thing and how long they’ve been at it.' },
      { name: 'Your work', line: 'A job from start to finish, filmed while your team keeps working.' },
      { name: 'What’s new', line: 'New stock, a new hire or a busy Saturday.' },
    ],
    work: ['Silverline Trailer Sales'],
  },
} satisfies Record<string, ServicePage>

export const pageFor = (service: string) => Object.values(pages).find((p) => p.service === service)!.path
