import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='container mx-auto px-20 py-10'>  
      <h1 className='text-[48px] font-bold mb-2'>Users</h1>
      <div className='flex items-center gap-7.5 flex-wrap m-auto'>
        <Card name='Farrux Mengboyev' job='Frontend Developer' />
        <Card name='Nizommiddin Rahimberdiyev' job='Web Designer' />
        <Card name='Ilyosbek' job='UX Designer' /> 
        <Card name='Murodbek Fayzikhanov' job='Backend Developer' /> 
        <Card name='Mirfazil Mirsharipov' job='Frontend Developer' /> 
        <Card name='Temur Alixanov' job='Bloger' /> 
        <Card name='dili.me' job='Bloger' /> 
        <Card name='Aslamboy' job='PUBG' /> 
        <Card name='Omonxon' job='Bloger' /> 
        <Card name='Isomtv' job='YouTuber ' /> 
      </div>
    </div>
  )
}

export default App