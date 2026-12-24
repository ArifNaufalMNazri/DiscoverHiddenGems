"use cache"

//Dependencies
import type { JSX } from "react/jsx-runtime"
import { Suspense } from "react"
import Image from "next/image"
import React from "react"

export default async function LoadingPage({children}: Readonly<{children: React.ReactNode}>): Promise<JSX.Element> {
  const loadingPhrases: string[] = ['Getting your games now...', 
                                  'Looking for games in this genre...', 
                                  "This'll only take a bit!", 
                                  'Making complicated API call...', 
                                  "Where'd we keep those games again?", 
                                  'Serving your games in a moment...'
  ]

  const getRandomLoadingPhrase = (): string => {
    const randomIndex = Math.floor(Math.random() * loadingPhrases.length)
    return loadingPhrases[randomIndex]
  }

  return (
    <Suspense fallback = {
              <>
                <Suspense fallback={<p>Getting a loading phrase</p>}>
                  <h3>{getRandomLoadingPhrase()}</h3>
                </Suspense>
                <Image
                  width = {400}
                  height = {400}
                  src = '/loading.gif'
                  alt = 'loading gif'
                />
      </>}
      >
        {children}
      </Suspense>
  )
}