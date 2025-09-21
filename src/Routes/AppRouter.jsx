
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Notfound from '../404/Notfound'
import Home from '../pages/Home'
import About from '../pages/About'
export default function AppRouter() {
    return (
        <>
                <Routes>
                    <Route path='/' element={<Home/>} />
                    <Route path='/about' element={<About/>} />
                    <Route path='*' element={<Notfound />} />
                </Routes>
        </>
    )
}
