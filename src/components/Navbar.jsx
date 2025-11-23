import React from 'react'
import { navLinks, navIcons } from '#constants'
import dayjs from 'dayjs'
// import { navLinks } from '#constants/index.js'
const Navbar = () => {
  return (
    <nav>
        <div>
            <img src="/images/logo.svg" alt="apple-logo" />

            <p className='font-bold'>Harman Khurmi's Portfolio</p>

            <ul>
                {navLinks.map((item) => (
                    <li key={item.id}>
                        <p>{item.name}</p>
                    </li>
                ))}
            </ul>
        </div>
        <div>
            <ul>
                {navIcons.map((item) => (
                    <li key={item.id}>
                        <img src={item.img} alt={item.name} />
                    </li>
                ))}
            </ul>
            <time>{dayjs().format('ddd, MMM D h:mm A')}</time>
        </div>
    </nav>
  )
}

export default Navbar