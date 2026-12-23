import type { JSX } from "react/jsx-runtime";
import { displayedDataProps } from "../types";
import Image from "next/image";

export default function FailedFetch({ dataArray }: { dataArray: displayedDataProps[] | null}): JSX.Element{
  return dataArray === null ? /*Error page for failed fetching of data*/(
    <section className = 'error-page'>
      <Image 
        width = {200}
        height = {200}
        src = '/failedFetch.webp'
        alt = 'Magnifying glass with question mark inside'
      />
      <h1>Failed to get your games</h1>
      <p>It seeme like we're having a bit of trouble right now. Try coming back again later.</p>
    </section>
    ) : /*Error page for 0 games found in genre*/(
      <section className = 'error-page'>
        <Image 
          width = {200}
          height = {200}
          src = '/noMatches.webp'
          alt = 'Magnifying glass with question mark inside'
        />
        <h2>There doesn't seem to be any niche games in this genre right now</h2>
        <p>Try another genre</p>
      </section>
    )
}