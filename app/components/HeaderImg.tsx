"use client"
import { useRef, useState } from "react"

export default function HeaderImg({ url }: { url: string}) {
  const ImageRef =  useRef<HTMLImageElement>(null)
  const [dimensions, setDimensions] = useState({width: 0, height: 0})
  
  function getDimensions() {
    const Image = ImageRef.current
    if (Image) {
      setDimensions({width: Image.naturalWidth/5, height: Image.naturalHeight/5})
    } else {
      setDimensions({width: 20, height: 20})
    }
  }

  return (
    <img 
      src = {url}
      alt = 'No Header Image Found'
      width = {300}
      ref = {ImageRef}
      className = 'header-img'
    />
  )
}