import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'

const ASPECT_RATIOS: Record<string, { width: number; height: number }> = {
  '1:1': { width: 1080, height: 1080 },
  '4:3': { width: 1440, height: 1080 },
  '16:9': { width: 1920, height: 1080 },
  '9:16': { width: 1080, height: 1920 },
  '2.39:1': { width: 2560, height: 1072 },
}

const QUALITIES: Record<string, { width: number; height: number }> = {
  '480p': { width: 720, height: 480 },
  '720p': { width: 1280, height: 720 },
  '1080p': { width: 1920, height: 1080 },
  '1440p': { width: 2560, height: 1440 },
  '2160p': { width: 3840, height: 2160 },
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const type = formData.get('type') as string
    const prompt = formData.get('prompt') as string
    const aspectRatio = formData.get('aspectRatio') as string
    const quality = formData.get('quality') as string
    const duration = parseInt(formData.get('duration') as string) || 5

    // Ensure output directory exists
    const outputDir = path.join(process.cwd(), 'tmp', 'outputs')
    if (!existsSync(outputDir)) {
      await mkdir(outputDir, { recursive: true })
    }

    let result: Buffer

    if (type === 'image') {
      // Text to Image Generation
      result = await generateImage(prompt, aspectRatio, quality)
    } else if (type === 'video') {
      // Text to Video Generation
      result = await generateVideo(prompt, aspectRatio, quality, duration)
    } else if (type === 'merge') {
      // Merge two images into video
      const image1 = formData.get('image1') as File
      const image2 = formData.get('image2') as File

      if (!image1 || !image2) {
        return NextResponse.json(
          { error: 'Both images are required for merge' },
          { status: 400 }
        )
      }

      result = await mergeImagesToVideo(image1, image2, aspectRatio, quality, duration)
    } else {
      return NextResponse.json(
        { error: 'Invalid generation type' },
        { status: 400 }
      )
    }

    // Return the generated media
    return new NextResponse(result, {
      status: 200,
      headers: {
        'Content-Type': type === 'image' ? 'image/png' : 'video/mp4',
        'Content-Disposition': `attachment; filename="ai-${type}-${randomUUID()}.${type === 'image' ? 'png' : 'mp4'}"`,
      },
    })
  } catch (error) {
    console.error('Error in AI generation:', error)
    return NextResponse.json(
      { error: 'Failed to generate media' },
      { status: 500 }
    )
  }
}

// Generate Image from Text Prompt
async function generateImage(
  prompt: string,
  aspectRatio: string,
  quality: string
): Promise<Buffer> {
  // Simulate AI image generation with placeholder
  // In production, this would call Stable Diffusion, DALL-E, or similar API

  const dimensions = calculateDimensions(aspectRatio, quality)

  // Create a simple placeholder image (in production, use actual AI API)
  // This is a simulation that returns a base64 encoded placeholder
  const placeholderImage = generatePlaceholderImage(dimensions.width, dimensions.height, prompt)

  return placeholderImage
}

// Generate Video from Text Prompt
async function generateVideo(
  prompt: string,
  aspectRatio: string,
  quality: string,
  duration: number
): Promise<Buffer> {
  // Simulate AI video generation
  // In production, this would call RunwayML, Pika Labs, or similar API

  const dimensions = calculateDimensions(aspectRatio, quality)

  // Create a placeholder video (simulation)
  const placeholderVideo = await generatePlaceholderVideo(
    dimensions.width,
    dimensions.height,
    duration,
    prompt
  )

  return placeholderVideo
}

// Merge Two Images into Video
async function mergeImagesToVideo(
  image1: File,
  image2: File,
  aspectRatio: string,
  quality: string,
  duration: number
): Promise<Buffer> {
  const dimensions = calculateDimensions(aspectRatio, quality)

  // Convert uploaded files to buffers
  const buffer1 = Buffer.from(await image1.arrayBuffer())
  const buffer2 = Buffer.from(await image2.arrayBuffer())

  // In production, you would use FFmpeg to merge images with transitions
  // This is a simulation
  const placeholderVideo = await generatePlaceholderVideo(
    dimensions.width,
    dimensions.height,
    duration,
    'Merged video from two images'
  )

  return placeholderVideo
}

// Calculate output dimensions based on aspect ratio and quality
function calculateDimensions(aspectRatio: string, quality: string) {
  const ratio = ASPECT_RATIOS[aspectRatio] || ASPECT_RATIOS['16:9']
  const qual = QUALITIES[quality] || QUALITIES['1080p']

  // Use quality dimensions, but maintain aspect ratio
  const ratioValue = ratio.width / ratio.height

  let finalWidth = qual.width
  let finalHeight = qual.height

  // Adjust based on aspect ratio
  if (ratioValue > 1) {
    // Landscape
    finalHeight = Math.round(finalWidth / ratioValue)
  } else {
    // Portrait
    finalWidth = Math.round(finalHeight * ratioValue)
  }

  return {
    width: Math.max(finalWidth, 720),
    height: Math.max(finalHeight, 480),
  }
}

// Generate a placeholder image (simulation)
function generatePlaceholderImage(width: number, height: number, text: string): Buffer {
  // In production, this would call actual AI APIs like:
  // - Stable Diffusion API (https://stability.ai/)
  // - DALL-E API (https://openai.com/dall-e-3)
  // - Midjourney API
  // - Replicate API (https://replicate.com)

  // For demo purposes, return a simple SVG as placeholder
  const escapedText = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')

  const displayText = escapedText.length > 100 ? escapedText.substring(0, 100) + '...' : escapedText

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8B5CF6;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#EC4899;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#F43F5E;stop-opacity:1" />
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
    </pattern>
  </defs>

  <!-- Background -->
  <rect width="100%" height="100%" fill="url(#grad1)" />
  <rect width="100%" height="100%" fill="url(#grid)" />

  <!-- Decorative circles -->
  <circle cx="${width * 0.2}" cy="${height * 0.3}" r="${Math.min(width, height) * 0.15}" fill="rgba(255,255,255,0.05)" />
  <circle cx="${width * 0.8}" cy="${height * 0.7}" r="${Math.min(width, height) * 0.2}" fill="rgba(255,255,255,0.05)" />

  <!-- Text content -->
  <text x="50%" y="45%" font-family="Arial, Helvetica, sans-serif" font-size="${Math.max(32, Math.round(width / 40))}" fill="white" text-anchor="middle" font-weight="bold">
    ${displayText}
  </text>

  <text x="50%" y="55%" font-family="Arial, Helvetica, sans-serif" font-size="${Math.max(20, Math.round(width / 60))}" fill="rgba(255,255,255,0.8)" text-anchor="middle">
    ${width} x ${height} • AI Generated Preview
  </text>

  <text x="50%" y="95%" font-family="Arial, Helvetica, sans-serif" font-size="${Math.max(14, Math.round(width / 80))}" fill="rgba(255,255,255,0.6)" text-anchor="middle">
    Demo Mode - Connect to AI API for production use
  </text>
</svg>`

  return Buffer.from(svg)
}

// Generate a placeholder video (simulation)
async function generatePlaceholderVideo(
  width: number,
  height: number,
  duration: number,
  text: string
): Promise<Buffer> {
  // In production, this would call actual AI video APIs like:
  // - RunwayML Gen-2 API
  // - Pika Labs API
  // - Stability AI Video API
  // - Replicate Video API

  // For demo purposes, create an MP4 with FFmpeg (if available)
  // or return a placeholder

  // This is a simulation - in production you'd use actual video generation
  const info = {
    width,
    height,
    duration,
    prompt: text,
    timestamp: new Date().toISOString(),
  }

  // Return JSON as buffer for demo (in production, return actual video buffer)
  return Buffer.from(JSON.stringify(info, null, 2))
}
