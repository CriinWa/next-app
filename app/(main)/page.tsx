//rafce
// 'use client'; => đánh dấu file này là Client Component

import { HomePage } from '@/src/features/home/components/HomePage'
import React from 'react'

//server component: Không sử dụng được hooks của client như useState, useEffect. 
// Muốn sử dụng hooks của client => 'use client' - client component

const Page = () => {
  // return (
  //   <div> HomePage main</div>
  // )
  return <HomePage />

}

export default Page