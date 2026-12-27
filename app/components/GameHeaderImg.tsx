"use client"
import { useRef, useState } from "react"

export default function HeaderImg({ url }: { url: string}) {
  const ImageRef =  useRef<HTMLImageElement>(null)
  return (
    <img 
      src = {url}
      alt = 'No Header Image Found'
      height = {170}
      width = {390}
      ref = {ImageRef}
      className = 'header-img'
      title = 'Game Header Image'
    />
  )
}