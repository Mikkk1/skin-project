"use client"

import React, { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Textarea } from "@/components/ui/textarea"
import { Send, AlertTriangle, Loader2, FileImage } from "lucide-react"
import { cn } from "@/lib/utils"
import apiClient from "@/lib/api"
import ReactMarkdown from "react-markdown"

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  image?: string;
  analysis?: {
    class_full: string;
    confidence: string;
  };
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", type: "assistant", content: "Hello! Upload a clear image of a skin lesion for analysis." },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() && !selectedImage) return

    setIsLoading(true)

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input || "Please analyze this image.",
      image: imagePreview || undefined,
    }
    setMessages((prev) => [...prev, userMessage])

    // Reset inputs immediately
    const currentInput = input;
    const currentImageFile = selectedImage;
    setInput("")
    setSelectedImage(null)
    setImagePreview(null)

    try {
      let assistantMessage: Message;
      if (currentImageFile) {
        // --- CORE LOGIC: Image Upload API Call ---
        const formData = new FormData();
        formData.append('image', currentImageFile);
        const response = await apiClient.post('/chat/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        assistantMessage = {
          id: (Date.now() + 1).toString(),
          type: "assistant",
          content: `I have analyzed the image. Here are the results:`,
          analysis: response.data.prediction,
        }
      } else {
        // --- CORE LOGIC: Text Chat API Call ---
        const response = await apiClient.post('/chat/message', { message: currentInput });
        assistantMessage = {
          id: (Date.now() + 1).toString(),
          type: "assistant",
          content: response.data.response,
        }
      }
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
      }
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8">
      <div className="w-full max-w-4xl">
        <Alert className="mb-6 border-amber-200 bg-amber-50">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <AlertDescription className="text-amber-800">
            <strong>Medical Disclaimer:</strong> This AI tool is for informational purposes only. It is not a substitute for professional medical diagnosis.
          </AlertDescription>
        </Alert>
        <Card className="h-[75vh] flex flex-col">
          <CardHeader className="border-b">
            <CardTitle>AI Skin Analysis</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={cn("flex", message.type === "user" ? "justify-end" : "justify-start")}>
                <div className={cn("max-w-[80%] rounded-lg p-3", message.type === "user" ? "bg-emerald-600 text-white" : "bg-white border")}>
                  {message.image && <img src={message.image} alt="Uploaded lesion" className="rounded-lg mb-2 max-w-xs" />}
                  <div className="whitespace-pre-wrap">
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                  </div>
                  {message.analysis && (
                    <div className="mt-3 pt-3 border-t border-emerald-200/50">
                      <p><strong>Result:</strong> {message.analysis.class_full}</p>
                      <p><strong>Confidence:</strong> {message.analysis.confidence}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isLoading && <div className="flex justify-start"><Loader2 className="w-5 h-5 animate-spin text-emerald-600" /></div>}
            <div ref={messagesEndRef} />
          </CardContent>
          <div className="border-t bg-white p-4">
            {imagePreview && (
              <div className="mb-2 relative w-20 h-20">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-lg" />
                <Button variant="ghost" size="sm" className="absolute -top-2 -right-2 bg-gray-700 text-white rounded-full h-6 w-6 p-0" onClick={() => { setSelectedImage(null); setImagePreview(null); }}>
                  X
                </Button>
              </div>
            )}
            <form onSubmit={handleSubmit} className="flex items-center space-x-2">
              <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Add a comment or ask a question..." className="flex-1 resize-none" disabled={isLoading} />
              <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()} disabled={isLoading}>
                <FileImage className="w-4 h-4" />
              </Button>
              <Button type="submit" disabled={isLoading || (!input.trim() && !selectedImage)} className="bg-emerald-600 hover:bg-emerald-700">
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </Button>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageSelect} className="hidden" />
            </form>
          </div>
        </Card>
      </div>
    </div>
  )
}