import Link from 'next/link'
// import { useRouter } from 'next/navigation'
import React from 'react'

export const Header = () => {
  
  // const router = useRouter();

  return (
    <header className='bg-black p-5'>
      <div className='mx-auto container flex items-center'>
        <h1 className='text-white'>Header</h1>n
        <nav className='text-white flex flex-1 justify-center gap-20'>
          <Link prefetch={false} href="/info" 
          // onNavigate={() => {console.log('Navigating to info')}} 
          // chỉ sữ dụng trong Client Component
          >
            Info
          </Link>
          <Link href="/detail">Detail</Link>
        </nav>

        {/* <button onClick={() => router.push('/info')}>Go to Info</button> */}
        {/* Demo dùng useRouter để điều hướng thay cho Link (15:43 video buổi 41) */}
      </div>
    </header>
  )
}
