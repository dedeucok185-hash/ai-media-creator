# AI Integration Guide

This guide explains how to integrate real AI services into the AI Media Creator application.

## Current Status

The application currently runs in **Demo Mode** with placeholder images. To use real AI generation, you need to integrate with AI service providers.

## Supported AI Services

### 1. Text-to-Image Generation

#### Stable Diffusion (Stability AI)
- **API**: https://api.stability.ai
- **Documentation**: https://platform.stability.ai/docs
- **Pricing**: Free tier available, then pay-per-use
- **Quality**: Excellent

```typescript
// Example integration for generateImage function
async function generateImageWithStability(
  prompt: string,
  width: number,
  height: number
): Promise<Buffer> {
  const response = await fetch(
    'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.STABILITY_API_KEY}`,
      },
      body: JSON.stringify({
        text_prompts: [{ text: prompt }],
        cfg_scale: 7,
        height: height,
        width: width,
        steps: 30,
      }),
    }
  )

  const data = await response.json()
  const base64Image = data.artifacts[0].base64
  return Buffer.from(base64Image, 'base64')
}
```

#### DALL-E 3 (OpenAI)
- **API**: https://platform.openai.com/docs/guides/images
- **Documentation**: https://platform.openai.com/docs/api-reference/images
- **Pricing**: Pay-per-use (~$0.04-0.12 per image)
- **Quality**: Excellent

```typescript
async function generateImageWithDalle(
  prompt: string,
  size: string
): Promise<Buffer> {
  const response = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'dall-e-3',
      prompt: prompt,
      n: 1,
      size: size, // '1024x1024', '1792x1024', '1024x1792'
      response_format: 'b64_json',
    }),
  })

  const data = await response.json()
  const base64Image = data.data[0].b64_json
  return Buffer.from(base64Image, 'base64')
}
```

#### Replicate (Multiple Models)
- **API**: https://replicate.com
- **Documentation**: https://replicate.com/docs
- **Pricing**: Pay-per-use (varies by model)
- **Quality**: Varies by model

```typescript
// Use with node-fetch
import Replicate from 'replicate'

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
})

async function generateImageWithReplicate(prompt: string) {
  const output = await replicate.run(
    'stability-ai/sdxl:39ed52f2a78e934b3ba6e2a89f5b1c712de7dfea535525255b1aa35c5565e08b',
    {
      input: {
        prompt: prompt,
        width: 1024,
        height: 1024,
      },
    }
  )
  // Returns array of image URLs
  return output
}
```

### 2. Text-to-Video Generation

#### RunwayML Gen-2
- **API**: https://dev.runwayml.com/
- **Documentation**: https://dev.runwayml.com/docs
- **Pricing**: Contact for pricing
- **Quality**: Excellent

```typescript
async function generateVideoWithRunway(
  prompt: string,
  duration: number
): Promise<Buffer> {
  const response = await fetch('https://api.dev.runwayml.com/v1/gen2/video', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.RUNWAY_API_KEY}`,
    },
    body: JSON.stringify({
      prompt: prompt,
      duration: duration,
      ratio: '16:9',
    }),
  })

  const data = await response.json()
  // Download video from returned URL
  const videoResponse = await fetch(data.output_url)
  return Buffer.from(await videoResponse.arrayBuffer())
}
```

#### Pika Labs
- **API**: https://pika.art
- **Documentation**: Contact for API access
- **Quality**: Good

#### Stability AI Video
- **API**: https://api.stability.ai
- **Documentation**: https://platform.stability.ai/docs/api-reference#tag-/video
- **Quality**: Good to Excellent

### 3. Image-to-Video Generation

For merging images into videos, you'll need:

1. **FFmpeg** for video processing
   - Install: `npm install @ffmpeg/ffmpeg @ffmpeg/util`
   - Or use server-side FFmpeg: `npm install fluent-ffmpeg`

```typescript
import ffmpeg from 'fluent-ffmpeg'
import path from 'path'

async function mergeImagesToVideoFFmpeg(
  image1Path: string,
  image2Path: string,
  duration: number,
  outputPath: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    ffmpeg()
      .input(image1Path)
      .loop(duration / 2)
      .input(image2Path)
      .loop(duration / 2)
      .complexFilter([
        '[0:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,fade=t=out:st=2:d=1[v0]',
        '[1:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,fade=t=in:st=0:d=1[v1]',
        '[v0][v1]concat=n=2:v=1:a=0[outv]'
      ])
      .outputOptions('-map [outv]')
      .outputOptions('-t', duration.toString())
      .output(outputPath)
      .on('end', () => resolve())
      .on('error', (err) => reject(err))
      .run()
  })
}
```

## Implementation Steps

1. **Choose your AI service provider** based on your budget and quality requirements

2. **Get API keys** from the provider's website

3. **Add environment variables** to `.env`:
   ```env
   STABILITY_API_KEY=your_key_here
   OPENAI_API_KEY=your_key_here
   REPLICATE_API_TOKEN=your_key_here
   RUNWAY_API_KEY=your_key_here
   ```

4. **Update `/app/api/ai/generate/route.ts`**:
   - Replace placeholder functions with real API calls
   - Add error handling
   - Add rate limiting
   - Add cost tracking

5. **Test thoroughly** before deploying to production

## Cost Considerations

- **DALL-E 3**: ~$0.04-0.12 per image
- **Stable Diffusion**: ~$0.01-0.05 per image
- **Video Generation**: Varies widely ($0.10-1.00 per second)
- **Replicate**: Pay per second of computation

## Rate Limiting

To prevent abuse, implement rate limiting:

```typescript
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '1 m'),
})

export async function POST(req: NextRequest) {
  const identifier = req.ip ?? 'anonymous'
  const { success } = await ratelimit.limit(identifier)

  if (!success) {
    return NextResponse.json(
      { error: 'Too many requests' },
      { status: 429 }
    )
  }
  // ... rest of the code
}
```

## Security Best Practices

1. Never commit API keys to git
2. Use environment variables for all secrets
3. Implement user authentication to track usage
4. Add cost limits per user
5. Validate and sanitize all inputs
6. Implement content moderation
7. Monitor for abuse

## Production Checklist

- [ ] Integrated with AI service provider
- [ ] API keys stored securely
- [ ] Rate limiting implemented
- [ ] User authentication required
- [ ] Cost tracking in place
- [ ] Error handling robust
- [ ] Content moderation added
- [ ] Monitoring and logging
- [ ] Testing completed
- [ ] Documentation updated

## Demo Mode Limitations

The current demo mode:
- Generates SVG placeholder images
- Does not create actual videos
- Does not use AI generation
- Is only for UI/UX demonstration

For production use, you MUST integrate with real AI services as described above.
