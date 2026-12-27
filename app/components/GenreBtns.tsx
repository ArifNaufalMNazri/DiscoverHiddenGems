// Dependencies
import type { JSX } from 'react'
import { Jersey_20 } from 'next/font/google'
import clsx from 'clsx'

const Jersey20 = Jersey_20({
  weight: ['400'],
  subsets: ['latin']
})

export default function GenreBtns(): JSX.Element {
  const genres: string[] = ['Action', 
                          'Adventure', 
                          'Casual', 
                          'Indie', 
                          'Massively Multiplayer', 
                          'RPG', 
                          'Simulation', 
                          'Sports', 
                          'Strategy', 
                          'All'
                         ]

  const genreBtnArray = genres.map(genre => {
      return <button 
                className = {clsx('genre-btn', Jersey20.className)} 
                id = {genre === 'Massively Multiplayer' ? 'Massively+Multiplayer' : genre} 
                type = 'submit' 
                name = 'genre' 
                value = {genre.toLowerCase()} 
                key = {genre}
                title = {`Genre: ${genre} `}
              >{genre}</button>
    }
)

  return (

    <div id = 'genres-container'>
      <h3>Genres -- Take your pick!</h3>
      <form action = '/' method = 'GET' id = 'genre-btn-container'>
          {genreBtnArray}
      </form>
    </div>

  )
}