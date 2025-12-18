"use client"

import { useState } from 'react'
import { UploadArea } from '@/components/main/upload-area'
import { ProcessingOptions } from '@/components/main/processing-options'
import { ResultDisplay } from '@/components/main/result-display'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FileText, Image, Video, Music } from 'lucide-react'

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [processing, setProcessing] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('text')

  const handleUpload = async (file: File) => {
    setFile(file)
    setProcessing(true)
    
    // Simulate AI processing
    setTimeout(() => {
      const mockResult = {
        id: 'result-' + Date.now(),
        type: file.type.startsWith('image/') ? 'image' : 
               file.type.startsWith('video/') ? 'video' : 'text',
        content: `Processed ${file.name} successfully!\n\nGenerated content:\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
        stats: {
          processingTime: '2.3s',
          tokensUsed: 1456,
          confidence: 0.92
        }
      }
      setResult(mockResult)
      setProcessing(false)
    }, 2000)
  }

  const handleCopy = () => {
    if (result?.content) {
      navigator.clipboard.writeText(result.content)
    }
  }

  const handleDownload = () => {
    if (result?.content) {
      const blob = new Blob([result.content], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `ai-result-${Date.now()}.txt`
      a.click()
      URL.revokeObjectURL(url)
    }
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">AI Processing Studio</h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Upload your files and let our AI work its magic. Generate content, analyze data, and create amazing results.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="text" className="flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>Text</span>
          </TabsTrigger>
          <TabsTrigger value="image" className="flex items-center space-x-2">
            <Image className="h-4 w-4" />
            <span>Image</span>
          </TabsTrigger>
          <TabsTrigger value="video" className="flex items-center space-x-2">
            <Video className="h-4 w-4" />
            <span>Video</span>
          </TabsTrigger>
          <TabsTrigger value="audio" className="flex items-center space-x-2">
            <Music className="h-4 w-4" />
            <span>Audio</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Upload & Process</CardTitle>
                <CardDescription>
                  Upload your file and select processing options
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <UploadArea onUpload={handleUpload} disabled={processing} />
                <ProcessingOptions fileType={activeTab} />
              </CardContent>
            </Card>

            <Card className="animate-fade-in">
              <CardHeader>
                <CardTitle>Results</CardTitle>
                <CardDescription>
                  View and manage your processed content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResultDisplay
                  file={file}
                  processing={processing}
                  result={result}
                  onCopy={handleCopy}
                  onDownload={handleDownload}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}