import React from 'react'
import Style from './CategoryList.module.css'
import Link from 'next/link'
import Image from 'next/image'

const getData = async () => {
  const res = await fetch("http://localhost:3000/api/categories", {cache: 'no-store'});

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
};

export const CategoryList = async() => {
  const data = await getData();
  return (
    <div className={Style.container}>
      <h1 className={Style.title}>popular categories</h1>
      <div className={Style.categories}>
          {data?.map((item) => (
          <Link href={`/blog?cat=${item.title}`} className={`${Style.category} ${Style[item.slug]}`} key={item.id}>
            { item.img && (<Image
            src={item.img || "/default-category.jpg"}
            alt=""
            width={32}
            height={32}
            className={Style.image} />)}
            { item.title }
          </Link>
          ))}
      </div>
    </div>
  )
}
