import { Button, Frog, TextInput } from 'frog'

export const app = new Frog({
  title: 'Phone Flip Checker',
})

app.frame('/', (c) => {
  const { fid } = c.frameData || {}
  return c.res({
    image: (
      <div style={{ color: 'white', display: 'flex', flexDirection: 'column', backgroundColor: '#0052FF', padding: '40px' }}>
        <h1 style={{ fontSize: '50px' }}>📱 FlipCheck AI</h1>
        <p>Hello FID: {fid}! Start your 5-day streak for bonuses.</p>
        <p>Buying Poco F3? Safe Price: ₱6,500 - ₱7,500</p>
      </div>
    ),
    intents: [
      <TextInput placeholder="Model (e.g. Poco F3)" />,
      <Button value="check">Check Profit</Button>,
      <Button value="daily">Claim Daily $0.01</Button>,
    ],
  })
})

app.frame('/daily', (c) => {
  return c.res({
    image: (
      <div style={{ color: 'gold', backgroundColor: '#111', padding: '40px' }}>
        <h2>💰 Reward Claimed!</h2>
        <p>Streak: Day 1 of 5 🔥</p>
        <p>Keep going to unlock the Reseller Mint!</p>
      </div>
    ),
    intents: [<Button.Reset>Back</Button.Reset>],
  })
})
