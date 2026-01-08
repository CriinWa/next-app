import Link from 'next/link';
import React from 'react'

type Product = {
    id: number;
    name: string;
}


const getProducts = async () => {
    const res = await fetch('https://apistore.cybersoft.edu.vn/api/Product');
    // return res.json();
    return res.json() as Promise<{content: Product[]}>;
    // ép kiểu dữ liệu trả về, Promise để biết là hàm async trả về Promise
}

export const Products = async () => {
    //fetch khi dùng ở Server component, hàm fetch  có sẵn trong nodejs
    // còn muốn dùng ở Client component thì dùng axios, react-query

    // để gọi API ở server component thì để hàm async

    const products = await getProducts();
    // await để chờ dữ liệu trả về
    console.log('Nguyen ~ Products:', products);
  return (
    <div className='flex flex-col gap-5'>
        {/* {products.content.map((product) => (
            <div key={product.id}>
                {product.name}  
            </div>
        ))} */}

        {/* Thực hành (16:13 video buổi 41) */}
        {products.content.map((product) =>
            <Link className='font-medium' key={product.id} href={`/detail/${product.id}`} >
                {product.name}
            </Link>
        )}
    </div>
  )
}
