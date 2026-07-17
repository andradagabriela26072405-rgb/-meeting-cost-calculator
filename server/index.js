import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import OpenAI from 'openai'

const app = express()
app.use(cors())
app.use(express.json())

app.post('/api/meeting-advice', async (req, res) => {
  const { agenda, durationSeconds, cost, participants, currency } = req.body
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: 'AI advisor is not configured. Add OPENAI_API_KEY to .env.' })
  }
  if (!Number.isFinite(durationSeconds) || !Number.isFinite(cost) || !Number.isFinite(participants)) {
    return res.status(400).json({ error: 'Invalid meeting data.' })
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    const completion = await client.chat.completions.create({
      model: 'gpt-5.6',
      messages: [
        {
          role: 'system',
          content: 'You are a pragmatic meeting coach. Be concise, constructive, and specific. Use plain text with three short labelled sections: Async verdict, Better agenda, Ideal attendance.'
        },
        {
          role: 'user',
          content: `Assess this completed meeting. Agenda/topic: ${agenda || 'No agenda supplied'}. Duration: ${durationSeconds} seconds. Cost: ${cost.toFixed(2)} ${currency}. Attendees: ${participants}.\n\n1) Judge if it could have been an email or async message, with reasoning.\n2) Suggest a shorter, focused agenda next time.\n3) Suggest the ideal number of participants for this type of meeting.`
        }
      ]
    })
    return res.json({ advice: completion.choices[0]?.message?.content || 'No suggestions were returned.' })
  } catch (error) {
    console.error('Meeting advice failed:', error.message)
    return res.status(502).json({ error: 'The AI advisor could not respond. Please try again later.' })
  }
})

app.listen(process.env.PORT || 8787, () => console.log('Meeting advisor API ready'))
