import axios from 'axios'

export async function POST(req: Request) {
  try {
    const { message } = await req.json()

    const response = await axios.post(
      'https://api-inference.huggingface.co/models/google/flan-t5-large',
      {
        inputs: `Answer like a helpful customer support agent: ${message}`,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
        },
      }
    )

    const text = response.data[0].generated_text

    return Response.json({ reply: text })
  } catch (error: any) {
    return Response.json({
      reply: 'HF API error: ' + error.message,
    })
  }
}