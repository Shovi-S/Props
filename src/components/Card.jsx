import React from 'react'
import image from '/src/assets/image.png'

const Card = (props) => {
  return (
    <div className='w-151.5 bg-[#F2F2F2F2] flex items-center justify-start rounded-[20px] p-5 gap-5'>
        <img className='bg-[#FDE9CB] rounded-[70px] py-8.25 px-5' src={image} alt="" />

        <div>
            <h3 className='text-[32px] font-normal mb-2'> {props.name} </h3>
            <p className='text-[24px] text-[#666666]'> {props.job} </p>
        </div>
    </div>
  )
}

export default Card