import { useState } from 'react'
import { Assets } from './components/Assets'
import { Audience } from './components/Audience'
import { Contact } from './components/Contact'
import { Example } from './components/Example'
import { Footer } from './components/Footer'
import { GetStarted } from './components/GetStarted'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Platform } from './components/Platform'
import { Statement } from './components/Statement'
import { TryIt, type Tried } from './components/TryIt'
import { tryIt } from './content'

export function App() {
  // What the visitor tried in the calculator; the contact form sends it with the request
  const [tried, setTried] = useState<Tried>({ assetId: tryIt.assets[0].id, amount: tryIt.defaultAmount })

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Assets />
        <Audience />
        <Platform />
        <Example />
        <TryIt tried={tried} onChange={setTried} />
        <GetStarted />
        <Contact tried={tried} />
      </main>
      <Footer />
    </>
  )
}
