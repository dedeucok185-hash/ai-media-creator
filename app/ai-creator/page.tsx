'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Progress } from '@/components/ui/progress'
import { ImageIcon, Video, Download, Wand2, Loader2 } from 'lucide-react'

const ASPECT_RATIOS = [
  { value: '1:1', label: '1:1 - Persegi', width: 1080, height: 1080 },
  { value: '4:3', label: '4:3 - TV', width: 1440, height: 1080 },
  { value: '16:9', label: '16:9 - Widescreen', width: 1920, height: 1080 },
  { value: '9:16', label: '9:16 - Vertikal', width: 1080, height: 1920 },
  { value: '2.39:1', label: '2.39:1 - Cinemascope', width: 2560, height: 1072 },
]

const QUALITIES = [
  { value: '480p', label: '480p (SD)', width: 720, height: 480 },
  { value: '720p', label: '720p (HD)', width: 1280, height: 720 },
  { value: '1080p', label: '1080p (Full HD)', width: 1920, height: 1080 },
  { value: '1440p', label: '1440p (2K/QHD)', width: 2560, height: 1440 },
  { value: '2160p', label: '2160p (4K/UHD)', width: 3840, height: 2160 },
]

type GenerationType = 'image' | 'video' | 'merge'

export default function AICreatorPage() {
  const [activeTab, setActiveTab] = useState<GenerationType>('image')
  const [prompt, setPrompt] = useState('')
  const [aspectRatio, setAspectRatio] = useState('16:9')
  const [quality, setQuality] = useState('1080p')
  const [duration, setDuration] = useState([5])
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [generatedMedia, setGeneratedMedia] = useState<string | null>(null)
  const [image1, setImage1] = useState<File | null>(null)
  const [image2, setImage2] = useState<File | null>(null)

  const handleGenerate = async () => {
    if (!prompt && activeTab !== 'merge') return
    if (activeTab === 'merge' && (!image1 || !image2)) return

    setIsGenerating(true)
    setProgress(0)

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval)
          return 90
        }
        return prev + 10
      })
    }, 500)

    try {
      const formData = new FormData()
      formData.append('type', activeTab)
      formData.append('prompt', prompt)
      formData.append('aspectRatio', aspectRatio)
      formData.append('quality', quality)
      formData.append('duration', duration[0].toString())

      if (activeTab === 'merge') {
        formData.append('image1', image1!)
        formData.append('image2', image2!)
      }

      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) throw new Error('Generation failed')

      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      setGeneratedMedia(url)
      setProgress(100)
    } catch (error) {
      console.error('Error generating media:', error)
      alert('Gagal membuat media. Silakan coba lagi.')
    } finally {
      clearInterval(progressInterval)
      setIsGenerating(false)
    }
  }

  const handleDownload = () => {
    if (!generatedMedia) return

    const a = document.createElement('a')
    a.href = generatedMedia
    a.download = `ai-${activeTab}-${Date.now()}.${activeTab === 'image' ? 'png' : 'mp4'}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          AI Media Creator
        </h1>
        <p className="text-muted-foreground text-lg">
          Buat gambar dan video menakjubkan dengan kekuatan AI
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Panel - Controls */}
        <div className="space-y-6">
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as GenerationType)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="image" className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                Gambar
              </TabsTrigger>
              <TabsTrigger value="video" className="flex items-center gap-2">
                <Video className="w-4 h-4" />
                Video
              </TabsTrigger>
              <TabsTrigger value="merge" className="flex items-center gap-2">
                <Video className="w-4 h-4" />
                Gabung
              </TabsTrigger>
            </TabsList>

            <TabsContent value="image" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Buat Gambar dari Teks</CardTitle>
                  <CardDescription>
                    Masukkan deskripsi teks untuk membuat gambar dengan AI
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="image-prompt">Prompt Gambar</Label>
                    <Textarea
                      id="image-prompt"
                      placeholder="Seorang astronot berjalan di permukaan Mars dengan suasana yang dramatis..."
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      rows={4}
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="video" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Buat Video dari Teks</CardTitle>
                  <CardDescription>
                    Masukkan deskripsi teks untuk membuat video dengan AI
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="video-prompt">Prompt Video</Label>
                    <Textarea
                      id="video-prompt"
                      placeholder="Pemandangan pantai saat matahari terbenam dengan ombak yang tenang..."
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      rows={4}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="duration">Durasi Video: {duration[0]} detik</Label>
                    <Slider
                      id="duration"
                      min={3}
                      max={30}
                      step={1}
                      value={duration}
                      onValueChange={setDuration}
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="merge" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Gabungkan Dua Gambar Menjadi Video</CardTitle>
                  <CardDescription>
                    Upload dua gambar untuk digabungkan menjadi video transisi
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="image1">Gambar Pertama</Label>
                    <input
                      id="image1"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImage1(e.target.files?.[0] || null)}
                      className="mt-2 block w-full text-sm text-slate-500
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-md file:border-0
                        file:text-sm file:font-semibold
                        file:bg-purple-50 file:text-purple-700
                        hover:file:bg-purple-100
                        dark:file:bg-purple-900 dark:file:text-purple-300"
                    />
                  </div>

                  <div>
                    <Label htmlFor="image2">Gambar Kedua</Label>
                    <input
                      id="image2"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImage2(e.target.files?.[0] || null)}
                      className="mt-2 block w-full text-sm text-slate-500
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-md file:border-0
                        file:text-sm file:font-semibold
                        file:bg-purple-50 file:text-purple-700
                        hover:file:bg-purple-100
                        dark:file:bg-purple-900 dark:file:text-purple-300"
                    />
                  </div>

                  <div>
                    <Label htmlFor="merge-duration">Durasi Video: {duration[0]} detik</Label>
                    <Slider
                      id="merge-duration"
                      min={3}
                      max={10}
                      step={1}
                      value={duration}
                      onValueChange={setDuration}
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Common Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan Output</CardTitle>
              <CardDescription>Konfigurasi aspek rasio dan kualitas output</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="aspect-ratio">Aspek Rasio</Label>
                <Select value={aspectRatio} onValueChange={setAspectRatio}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Pilih aspek rasio" />
                  </SelectTrigger>
                  <SelectContent>
                    {ASPECT_RATIOS.map((ratio) => (
                      <SelectItem key={ratio.value} value={ratio.value}>
                        {ratio.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="quality">Kualitas</Label>
                <Select value={quality} onValueChange={setQuality}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Pilih kualitas" />
                  </SelectTrigger>
                  <SelectContent>
                    {QUALITIES.map((q) => (
                      <SelectItem key={q.value} value={q.value}>
                        {q.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-4">
                <Button
                  onClick={handleGenerate}
                  disabled={isGenerating || (!prompt && activeTab !== 'merge') || (activeTab === 'merge' && (!image1 || !image2))}
                  className="w-full"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sedang Memproses...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4 mr-2" />
                      Buat {activeTab === 'image' ? 'Gambar' : activeTab === 'video' ? 'Video' : 'Video Transisi'}
                    </>
                  )}
                </Button>
              </div>

              {isGenerating && (
                <div className="space-y-2">
                  <Progress value={progress} className="w-full" />
                  <p className="text-sm text-center text-muted-foreground">
                    {progress}% selesai
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Preview */}
        <div>
          <Card className="sticky top-8">
            <CardHeader>
              <CardTitle>Preview & Download</CardTitle>
              <CardDescription>
                Hasil {activeTab === 'image' ? 'gambar' : 'video'} akan muncul di sini
              </CardDescription>
            </CardHeader>
            <CardContent>
              {generatedMedia ? (
                <div className="space-y-4">
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                    {activeTab === 'image' ? (
                      <img
                        src={generatedMedia}
                        alt="Generated image"
                        className="max-w-full max-h-full object-contain"
                      />
                    ) : (
                      <video
                        src={generatedMedia}
                        controls
                        className="max-w-full max-h-full object-contain"
                      />
                    )}
                  </div>
                  <Button onClick={handleDownload} className="w-full" size="lg">
                    <Download className="w-4 h-4 mr-2" />
                    Download {activeTab === 'image' ? 'Gambar' : 'Video'}
                  </Button>
                </div>
              ) : (
                <div className="aspect-video bg-muted rounded-lg flex flex-col items-center justify-center p-8">
                  <Wand2 className="w-16 h-16 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground text-center">
                    Hasil {activeTab === 'image' ? 'gambar' : 'video'} Anda akan muncul di sini
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
