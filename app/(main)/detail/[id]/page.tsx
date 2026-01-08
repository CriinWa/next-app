import { DetailPage } from '@/src/features/detail/components/DetailPage'
import React from 'react'

type Props = {
    params: Promise<{ id: string }>
}

type Product = {
  id: string
  name: string
  price: number
  description: string
  image: string
  // Thêm các thuộc tính khác của sản phẩm nếu cần
}

//SSG - Static Site Generation
export const generateStaticParams = async () => { // tạo sẵn nội dung pagedetail khi build trang trước luôn, tạo sãn html trang đó để tăng tốc độ load trang
  //nếu muốn tạo tĩnh nhiều page detail cho nhiều id khác nhau
  const res = await fetch('https://apistore.cybersoft.edu.vn/api/Product');
  const products = (await res.json()) as { content: Product[] };
  return products.content.slice(0,10).map((product) => ({ //tạo tĩnh 10 page detail đầu tiên
    id: product.id.toString(),
  }));
}


const page = async ({ params }: Props) => {
    // Cách 1: Sử dụng trực tiếp params nếu không cần xử lý thêm
    // const param = await params;
    //async để chờ params được truyền vào từ URL, await để chờ Promise hoàn thành
    // console.log('Nguyen ~ param:', param);

    // Cách 2: Xử lý truyền param bằng props (16:28)
    const { id } = await params
    console.log('Nguyen ~ id:', id)

    //Cách 3: Sử dụng hook useParams (*chỉ dùng trong component*, không dùng trong page) (16:24)
    // import { useParams } from 'next/navigation';//
    // const { id } = useParams();//
    // console.log('Nguyen ~ id:', id);//

    // return <DetailPage />
    return <DetailPage id={id} /> //Cách 2, xong qua DetailPage.tsx để nhận props{id} 
}

export default page