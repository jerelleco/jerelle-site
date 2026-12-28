// What an owner is stuck on, in their words. The scenes are examples, never a real client's story or result.
export type Problem = { id: string; says: string; scene: string; story: string; use: string; clip: string; from: string }

export const problems: Problem[] = [
  {
    id: 'hiring', says: 'We can’t find good people.', clip: 'bosnak', from: 'Bosnak Welding, filmed with Banditos',
    scene: 'You post the job again. You get a pile of resumes and nobody you’d trust with the keys. The person you want is across town, good at their job and stuck under a boss who keeps passing them over. They aren’t reading job ads.',
    story: 'Somebody on your crew used to be that person. They tell us what the last place was like, why they took a chance on you and what’s changed at home since. The next one hears it and thinks, I want to work there.',
    use: 'In the job post, on your hiring page and in ads that reach people who aren’t looking yet.',
  },
  {
    id: 'known', says: 'Nobody knows we’re here.', clip: 'kb', from: 'KB Heating & Air Conditioning',
    scene: 'Your customers love you. Then the family two streets over hires somebody else for the exact thing you do, because they’d never heard your name.',
    story: 'Why you opened the doors, and who you’re there to help. One person hears it and calls you. Another doesn’t need you at all, but their sister does, and now you’re the one they send her to.',
    use: 'A commercial for TV and streaming, with short cuts for Facebook and Instagram.',
  },
  {
    id: 'brand', says: 'They know the name. They don’t know what we do.', clip: 'silverline', from: 'Silverline Trailer Sales',
    scene: 'People have driven past your sign for years. Ask them what you do and they get half of it right. So they call you for the small job and give somebody else the big one.',
    story: 'We pick the one thing you want to be known for. Then we keep showing it, through your people and the jobs they do every week, until folks around here can say it for you.',
    use: 'New video and photos every month, so your website, your ads and your posts all look like the same company.',
  },
  {
    id: 'competitor', says: 'The other guy keeps getting the call.', clip: 'genica', from: 'Genica Custom Builders',
    scene: 'You’ve seen their work. Yours is better. But they look better online, and that’s all the customer had to go on.',
    story: 'Someone you’ve helped tells it for you. What was going wrong, why they picked you and what it was like having you there. We film your work up close, so people can see the difference for themselves.',
    use: 'At the top of your website, and in the email you send with every quote.',
  },
  {
    id: 'bids', says: 'We keep losing bids.', clip: 'silverside', from: 'Silverside Industries, filmed with Banditos',
    scene: 'You answer the RFP. So does everybody else, and on paper you all sound the same. The people deciding have never met your crew or stood in your shop.',
    story: 'One job like theirs, from start to finish. Who ran it, how you planned it, what went sideways and what you did about it. Now they’ve seen how you handle a job before they hand you one.',
    use: 'Photos for the proposal, a film you can link to and something to play when they ask you to come and present.',
  },
]
