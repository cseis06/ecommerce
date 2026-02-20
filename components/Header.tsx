import React from 'react'
import Logo from '../public/logoGenz.png';
import Image from 'next/image';
import Link from 'next/link';
import { IconBrandWhatsapp, IconHeart, IconSearch, IconShoppingBag, IconUser } from '@tabler/icons-react';

const Header = () => {

  const categories = {
    categorias: [
      "APPLE",
      "AUTOMOTRIZ",
      "BEBIDAS",
      "BELLEZA",
      "CAMARAS",
      "CAMPING",
      "CASA Y ESCRITORIO",
      "CBD",
      "CELULARES",
      "COMESTIBLES",
      "COSMÉTICOS",
      "DEPORTES",
      "ELECTRODOMÉSTICOS",
      "ELECTRONICOS",
      "FUNDAS",
      "FUNKO",
      "GAMES",
      "GENERAL",
      "HOBBY",
      "INFORMATICA",
      "LINEA BLANCA",
      "MODA",
      "NOVEDADES SONOFF",
      "OFERTAS",
      "PADEL",
      "PERFUME",
      "PISCINA & ACCESORIOS",
      "RECEPTORES",
      "SALUD Y BELLEZA",
      "SAMSUNG",
      "SAMSUNG REFURBISHED",
      "SEGURIDAD",
      "SEMANA GEEK",
      "SUPLEMENTOS & VITAMINAS",
      "SWAP"
    ]
  }

  const brands = {
    marcas: [
      "LIFEGREEN",
      "HAYLOU",
      "THERABODY",
      "HUAWEI",
      "ORAIMO",
      "REALME",
      "SAMSUNG",
      "DOOGEE",
      "SONOFF",
      "HISENSE",
      "S3+"
    ]
  }

  console.log(categories, brands)

  return (
    <>
    <div className='flex h-2.5 w-full opacity-90'>
      <div className='w-full bg-amber-300' />
      <div className='w-full bg-orange-400' />
      <div className='w-full bg-pink-600' />
      <div className='w-full bg-purple-700' />
      <div className='w-full bg-blue-700' />
      <div className='w-full bg-sky-600' />
    </div>

    <header className='flex justify-between items-center px-16 bg-linear-to-r from-[#141414] via-black to-[#141414] shadow-md font-light text-white '>
      <div className='cursor-pointer w-32 py-4'>
        <Image src={Logo} alt="logo" className='w-full' />
      </div>

      <nav>
        <ul className='flex gap-4'>
          <li>
            <Link href='#'>
                Categorías
            </Link>
          </li>

          <li>
            <Link href='#'>
                Nuestras Marcas
            </Link>
          </li>

          <li>
            <Link href='#'>
                Genz Liquida
            </Link>
          </li>
        </ul>
      </nav>

      <div className='flex gap-4'>
        <Link href='#'>
          <IconSearch />
        </Link>

        <Link href='#'>
          <IconHeart />
        </Link>

        <button className='cursor-pointer'>
          <IconShoppingBag />
        </button>

        <Link href='#'>
          <IconUser />
        </Link>
      </div>
    </header>

    <div className='absolute bottom-3 right-3 h-16 w-16 bg-[#25d366] rounded-full shadow-md'>
      <Link href='https://web.whatsapp.com/' target='_blank' className='flex justify-center items-center w-full h-full text-white cursor-pointer'>
        <IconBrandWhatsapp size={36} />
      </Link>
    </div>
    </>
  )
}

export default Header