// 'use client'
// import { useParams } from 'next/navigation'
import Image from 'next/image'
import React from 'react'

type Product = {
  id: string
  name: string
  price: number
  description: string
  image: string
  // Thêm các thuộc tính khác của sản phẩm nếu cần
}

type DetailPageProps = {
  id: string
}

// có id rồi thì tiến hành fetch data theo id này
const getProductById = async (id: string) => {
  const res = await fetch(`https://apistore.cybersoft.edu.vn/api/Product/getbyid?id=${id}`)
  return res.json() as Promise<{ content: Product }>;
}



export const DetailPage = async({ id }: DetailPageProps) => { //Nhận props {id} từ page.tsx // Cách 2
  console.log('Nguyen ~ DetailPage id:', id)

  // const params = useParams(); //Cách 3: Sử dụng hook useParams (chỉ dùng trong component, không dùng trong page)
  // console.log('Nguyen ~ DetailPage params:', params);

  const product = (await getProductById(id)).content; //fetch data theo id nhận được
  console.log('Nguyen ~ product:', product);

  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Chi tiết sản phẩm</h1>
      <div className='border p-4 rounded-md shadow-md'>
        <h2 className='text-xl font-semibold mb-2'>{product.name}</h2>
        <p>Giá: {product.price}</p>
        <p>Mô tả: {product.description}</p>
        {/* Hiển thị các thông tin khác của sản phẩm nếu cần */}
        <Image src={product.image} alt={product.name} width={300} height={300} />

      </div>
    </div>
  )
}
