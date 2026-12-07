import { useState, useEffect } from 'react'

// Online images (loaded from the internet, no download needed)
const images = [
  { src: 'https://picsum.photos/id/1015/1000/600', caption: 'River valley' },
  { src: 'https://picsum.photos/id/1016/1000/600', caption: 'Mountain range' },
  { src: 'https://picsum.photos/id/1018/1000/600', caption: 'Rolling hills' },
  { src: 'https://picsum.photos/id/1024/1000/600', caption: 'Wildlife' },
  { src: 'https://picsum.photos/id/1035/1000/600', caption: 'Forest path' },
  { src: 'https://picsum.photos/id/1043/1000/600', caption: 'Coastal waves' },
  { src: 'https://picsum.photos/id/1050/1000/600', caption: 'Coastal cliffs' },
]

export default function App() {
  // currentIndex = which image is showing (starts at the first one)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const next = () => setCurrentIndex((i) => (i + 1) % images.length)
  const prev = () => setCurrentIndex((i) => (i - 1 + images.length) % images.length)

  // Auto-rotation every 3 seconds. The timer restarts whenever the image
  // changes, and is cleared on cleanup (no memory leaks).
  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, 3000)
    return () => clearInterval(timer)
  }, [currentIndex, paused])

  return (
    <main className="page">
      <h1 className="title">Photo Gallery</h1>

      <div
        className="carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <img
          key={currentIndex}
          className="slide"
          src={images[currentIndex].src}
          alt={images[currentIndex].caption}
        />

        <button className="arrow left" onClick={prev} aria-label="Previous image">
          ‹
        </button>
        <button className="arrow right" onClick={next} aria-label="Next image">
          ›
        </button>

        <div className="caption">
          <span>{images[currentIndex].caption}</span>
          <span className="count">
            {currentIndex + 1} / {images.length}
          </span>
        </div>
      </div>

      <div className="dots">
        {images.map((img, index) => (
          <button
            key={img.src}
            className={index === currentIndex ? 'dot active' : 'dot'}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to ${img.caption}`}
          />
        ))}
      </div>

      <p className="hint">{paused ? 'Paused (mouse is over the image)' : 'Auto-playing every 3 seconds'}</p>
    </main>
  )
}
