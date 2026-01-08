import React from 'react'
// import { useSearchParams } from 'next/navigation' // nếu dùng thì phải 'use client'

type Props = {
    searchParams: Promise<{ name: string }>
}

const page = async ({ searchParams }: Props) => { //server component
    // Cách 1: Sử dụng trực tiếp searchParams nếu không cần xử lý thêm
    const { name } = await searchParams
    console.log('Nguyen ~ name:', name)

    //gọi API lay du lieu theo name 
    // const info = getInfoByName(name);
    // console.log('Nguyen ~ info:', info);

  return 
    <div>page</div>
}

export default page