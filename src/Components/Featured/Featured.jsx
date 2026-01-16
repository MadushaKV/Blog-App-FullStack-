import React from 'react'
import Style from './Featured.module.css'
import Image from 'next/image'

export const Featured = () => {
  return (
    <div className={Style.container}>
      <h1 className={Style.title}>
        <b>Hey, KV dev here!</b> Descover my articles and ideas.
      </h1>
      <div className={Style.post}>
        <div className={Style.imgContainer}>
          <Image src="/p1.jpeg" alt="" fill className={Style.image} />
        </div>
        <div className={Style.textContainer}>
          <h1 className={Style.postTitle}>Lorem ipsum dolor sit amet consectetur adipisicing elit.</h1>
          <p className={Style.postDesc}>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            Assumenda veritatis velit facere ut facilis, alias suscipit odit ratione molestiae perferendis molestias commodi libero,
            ipsum deleniti culpa, repellat quia dolore magni!
          </p>
          <button className={Style.button}>Read More</button>
        </div>
      </div>
    </div>
  )
}
