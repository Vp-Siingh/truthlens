"use client"

import { useState } from "react"
import axios from "axios"

export default function Home() {

  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)

  const handleFileChange = (e) => {

    const selectedFile = e.target.files[0]

    setFile(selectedFile)

    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile))
    }
  }

  const uploadImage = async () => {

    if (!file) {
      alert("Please select image")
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
          }
        }
      )

      setResult(response.data.result)

    } catch (error) {

      console.error(error)
      alert("Analysis failed")

    }

    setLoading(false)
  }

  return (

    <main className="min-h-screen bg-black text-white px-6 py-16 flex flex-col items-center">

      {/* HERO */}

      <h1 className="text-6xl font-extrabold mb-4 text-center">
        TruthLens
      </h1>

      <p className="text-gray-400 text-center max-w-2xl mb-12 text-lg">
        AI-powered misleading claim detector for products,
        advertisements, supplements, and scam marketing.
      </p>

      {/* UPLOAD CARD */}

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 w-full max-w-2xl shadow-2xl">

        <input
          type="file"
          onChange={handleFileChange}
          className="mb-6"
        />

        {/* IMAGE PREVIEW */}

        {preview && (

          <img
            src={preview}
            alt="preview"
            className="rounded-2xl mb-6 max-h-96 w-full object-cover"
          />

        )}

        <button
          onClick={uploadImage}
          className="bg-white text-black px-6 py-4 rounded-2xl font-bold w-full hover:opacity-80 transition"
        >
          {loading ? "Analyzing..." : "Analyze Image"}
        </button>

      </div>

      {/* RESULT CARD */}

      {result && (

        <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-2xl w-full shadow-2xl whitespace-pre-wrap">

          <h2 className="text-3xl font-bold mb-6">
            🔍 TruthLens Analysis
          </h2>

          <div className="text-gray-200 leading-8">
            {result}
          </div>

        </div>

      )}

    </main>
  )
}