# Ex05 Image Carousel
## Date:

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
### App.css
```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: #1e1b2e;
  color: #f1eefc;
}

.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px 16px;
}

.title {
  margin: 0 0 20px;
  font-size: clamp(22px, 5vw, 32px);
  font-weight: 700;
  letter-spacing: 1px;
}

.carousel {
  position: relative;
  width: 100%;
  max-width: 720px;
  aspect-ratio: 5 / 3;
  overflow: hidden;
  border-radius: 20px;
  background: #2b2742;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
}

.slide {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  animation: fade 0.6s ease;
}

@keyframes fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  color: #fff;
  background: rgba(30, 27, 46, 0.6);
  backdrop-filter: blur(4px);
  transition: background 0.2s;
}

.arrow:hover {
  background: #f97316;
}

.left {
  left: 12px;
}

.right {
  right: 12px;
}

.caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: space-between;
  padding: 28px 18px 14px;
  font-weight: 600;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
}

.count {
  font-weight: 400;
  opacity: 0.8;
}

.dots {
  display: flex;
  gap: 10px;
  margin-top: 18px;
}

.dot {
  width: 11px;
  height: 11px;
  padding: 0;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  background: #5a5478;
  transition: all 0.25s;
}

.dot.active {
  width: 28px;
  border-radius: 6px;
  background: #f97316;
}

.hint {
  margin: 14px 0 0;
  font-size: 13px;
  color: #9d97bd;
}

@media (max-width: 480px) {
  .arrow {
    width: 36px;
    height: 36px;
    font-size: 22px;
  }
}
```
### App.jsx
```jsx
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
```
### main.jsx
```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```
### index.html
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Image Carousel</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

## OUTPUT

<img width="1057" height="747" alt="Screenshot 2026-12-07 161919" src="https://github.com/user-attachments/assets/9a9ae801-bf56-4fbc-b480-f30c47520b03" />
<img width="1001" height="742" alt="Screenshot 2026-12-07 161852" src="https://github.com/user-attachments/assets/92dc2a01-60be-46c6-b59d-58e2729cf49c" />
<img width="1014" height="756" alt="Screenshot 2026-12-07 161839" src="https://github.com/user-attachments/assets/34d7221a-dc2e-496e-be20-e5d879f868d1" />


## RESULT
The program for creating Image Carousel using React is executed successfully.
