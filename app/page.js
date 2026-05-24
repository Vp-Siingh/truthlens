"use client"

import { useState } from "react"
import axios from "axios"

export default function Home() {

  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)

  const [ocrText, setOcrText] = useState("")
  const [analysis, setAnalysis] = useState("")

  const [loading, setLoading] = useState(false)

  // =========================================
  // HANDLE IMAGE SELECTION
  // =========================================

  const handleFileChange = (e) => {

    const selectedFile = e.target.files[0]

    if (!selectedFile) return

    setFile(selectedFile)

    setPreview(
      URL.createObjectURL(selectedFile)
    )

    // Reset previous results

    setOcrText("")
    setAnalysis("")
  }

  // =========================================
  // IMAGE ANALYSIS
  // =========================================

  const uploadImage = async () => {

    if (!file) {

      alert("Please select an image")

      return
    }

    setLoading(true)

    const formData = new FormData()

    formData.append("file", file)

    try {

      const response = await axios.post(
        "https://truthlens-backend-97ew.onrender.com/analyze",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          },
          timeout: 120000
        }
      )

      setOcrText(
        response.data.ocr_text || "No text detected."
      )

      setAnalysis(
        response.data.result || "No analysis available."
      )

    } catch (error) {

      console.error(error)

      if (error.code === "ECONNABORTED") {

        alert(
          "Server is taking too long to respond. Render free tier may be waking up. Please try again."
        )

      } else {

        alert(
          "Analysis failed. Please try again."
        )
      }
    }

    setLoading(false)
  }

  // =========================================
  // UI
  // =========================================

  return (

    <main className="min-h-screen bg-black text-white px-6 py-16 flex flex-col items-center">

      {/* HERO */}

      <div className="text-center max-w-3xl">

        <h1 className="text-6xl font-extrabold mb-6">
          TruthLens
        </h1>

        <p className="text-zinc-400 text-lg leading-8">
          AI-powered misleading claim detector for
          advertisements, supplements, products,
          fake urgency tactics, and scam marketing.
        </p>

      </div>

      {/* UPLOAD CARD */}

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 w-full max-w-2xl shadow-2xl mt-12">

        <input
          type="file"
          onChange={handleFileChange}
          className="mb-6 w-full"
        />

        {/* IMAGE PREVIEW */}

        {preview && (

          <img
            src={preview}
            alt="preview"
            className="rounded-2xl mb-6 max-h-96 w-full object-cover border border-zinc-700"
          />

        )}

        {/* ANALYZE BUTTON */}

        <button
          onClick={uploadImage}
          disabled={loading}
          className="bg-white text-black px-6 py-4 rounded-2xl font-bold w-full hover:opacity-80 transition disabled:opacity-50"
        >

          {loading
            ? "Analyzing..."
            : "Analyze Image"}

        </button>

      </div>

      {/* OCR TEXT */}

      {ocrText && (

        <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-4xl w-full shadow-2xl">

          <h2 className="text-3xl font-bold mb-6">
            📄 Extracted OCR Text
          </h2>

          <div className="text-zinc-300 whitespace-pre-wrap leading-8">

            {ocrText}

          </div>

        </div>

      )}

      {/* ANALYSIS */}

      {analysis && (

        <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-4xl w-full shadow-2xl">

          <h2 className="text-3xl font-bold mb-6">
            🔍 TruthLens Analysis
          </h2>

          <div className="text-zinc-200 whitespace-pre-wrap leading-8">

            {analysis}

          </div>

        </div>

      )}

    </main>
  )
}