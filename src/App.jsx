import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [Userdata, setUserdata] = useState([])
  const [Index, setIndex] = useState(2)

  useEffect(() => {
    setUserdata([])
    getimage()
  }, [Index])

  const getimage = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${Index}&limit=10`
    )
    setUserdata(response.data)
  }

  // 🔹 Loading UI
  let returnwala = (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center">
        <div className="h-12 w-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <h2 className="text-xl text-slate-300 font-semibold">
          Loading images...
        </h2>
      </div>
    </div>
  )

  // 🔹 Gallery UI
  if (Userdata.length > 0) {
    returnwala = (
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-wrap justify-center gap-10">
          {Userdata.map((props) => (
            <a
              key={props.id}
              href={props.url}
              target="_blank"


            >
              <div className="h-64 w-64 bg-gray-800 rounded-2xl overflow-hidden shadow-lg transition transform group-hover:scale-105 group-hover:shadow-2xl">
                <div className="h-[80%] w-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src={props.download_url}

                  />
                </div>

                <div className="h-[20%] flex items-center justify-center bg-gray-900">
                  <h1 className="text-slate-200 text-lg font-medium truncate px-2">
                    {props.author}
                  </h1>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-linear-to-br from-gray-900 via-gray-800 to-black min-h-screen">
      {/* Gallery / Loading */}
      {returnwala}

      {/* Pagination */}
      <div className="flex justify-center items-center gap-8 py-10">
        <button
          onClick={() => setIndex((prev) => Math.max(2, prev - 1))}
          disabled={Index === 2}
          className={`px-6 py-2 rounded-full text-lg font-semibold transition
            ${Index === 2
              ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
              : 'bg-amber-500 text-black hover:bg-amber-400'
            }`}
        >
          ◀ Prev
        </button>

        <div className="px-6 py-2 bg-gray-200 rounded-full text-lg font-semibold">
          Page <span className="text-gray-900">{Index - 1}</span>
        </div>

        <button
          onClick={() => setIndex((prev) => prev + 1)}
          className="px-6 py-2 rounded-full text-lg font-semibold bg-amber-500 text-black hover:bg-amber-400 transition"
        >
          Next ▶
        </button>
      </div>
    </div>
  )
}

export default App
