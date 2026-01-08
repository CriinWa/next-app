import React from 'react'
import { Footer } from './Footer'
import { Header } from './Header'

type MainLayoutProps = {
  children: React.ReactNode
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className='flex flex-col h-screen overflow-hidden'>
        <Header />
        <div className="flex-1 flex flex-col overflow-auto">
          <main className='main-content flex-1 container mx-auto'>
            <div className="main-inner">{children}</div>
          </main>
          <Footer />
        </div>
    </div>
  )
}
