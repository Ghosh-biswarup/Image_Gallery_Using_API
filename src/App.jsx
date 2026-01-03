import axios from 'axios';
import Navbar from './navbar';
import Search from './searchbar';
import Loader from './loader';
import './App.css'
import { useEffect, useState } from 'react';


function App() {

  const [useData, setUseData] = useState([])
  const [Index, setIndex] = useState(1)

  const getData = async ()=>{
    const response = await  axios.get(`https://picsum.photos/v2/list?page=${Index}&limit=50`)

    setUseData(response.data);
    console.log(response.data);

    
  }

  useEffect(() => {
    getData()    
  }, [Index])
  
  
      let print= <div><Loader/></div>
      if (useData.length>0) {
        print = useData.map(function(elem, idx){
          return <div key={idx}>
          
          <div className='h-100 w-150 overflow-hidden bg-black flex  justify-center '>
           
            <a href={elem.url}>

            <img src={elem.download_url}  alt="Preview Image" srcset="" className='h-full object-cover  bg-black' />
            </a>
            
          </div> <h4 className='text-amber-50 text-lg font-medium bg-black pl-2'>Clicked by : {elem.author}</h4></div>
        })
      }

  return (
    <>
      <Navbar/>  
<div className='bg-black w-screen p-4 text-white flex flex-row items-center justify-center overflow-auto' > <Search/></div>
      
     <div className='bg-black h-screen p-4 text-white overflow-auto "overflow-y-scroll [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"' >

         <div className='text-amber-50 text-3xl  flex flex-wrap gap-5 flex-row p-4 m-2 items-center justify-center bg-black overflow-auto '>{print}</div>

     </div>
     <div className='w-screen flex items-center justify-center bg-black '>

     
             <div className="flex items-center justify-between w-full max-w-80 text-gray-500 font-2xl bg-black mb-6 mt-3">
            <button type="button" aria-label="prev" style={{ opacity: Index == 1 ? 0.5 : 1 }}  className="rounded-full border text-bold border-slate-200 hover:bg-slate-100/70 active:scale-95 transition-all"
            onClick={()=>{
              if (Index>1) {
                setIndex(Index-1)
                setUseData([])
          
              }
           
            }}
            >
                <svg width="60" height="60" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.499 12.85a.9.9 0 0 1 .57.205l.067.06a.9.9 0 0 1 .06 1.206l-.06.066-5.585 5.586-.028.027.028.027 5.585 5.587a.9.9 0 0 1 .06 1.207l-.06.066a.9.9 0 0 1-1.207.06l-.066-.06-6.25-6.25a1 1 0 0 1-.158-.212l-.038-.08a.9.9 0 0 1-.03-.606l.03-.083a1 1 0 0 1 .137-.226l.06-.066 6.25-6.25a.9.9 0 0 1 .635-.263Z" fill="#475569" stroke="#475569" strokeWidth=".078"/>
                </svg>
            </button>
        
            <h2 className='text-white text-xl'>Page {Index} of 100</h2>
        
            <button type="button" aria-label="next" className="rounded-full border border-slate-200 hover:bg-slate-100/70 active:scale-95 transition-all" 
            onClick={()=>{
             setIndex(Index+1)
             setUseData([])
            }}>
                <svg className="rotate-180" width="60" height="60" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.499 12.85a.9.9 0 0 1 .57.205l.067.06a.9.9 0 0 1 .06 1.206l-.06.066-5.585 5.586-.028.027.028.027 5.585 5.587a.9.9 0 0 1 .06 1.207l-.06.066a.9.9 0 0 1-1.207.06l-.066-.06-6.25-6.25a1 1 0 0 1-.158-.212l-.038-.08a.9.9 0 0 1-.03-.606l.03-.083a1 1 0 0 1 .137-.226l.06-.066 6.25-6.25a.9.9 0 0 1 .635-.263Z" fill="#475569" stroke="#475569" strokeWidth=".078"/>
                </svg>
            </button>
        </div></div>
    </>
  )
}

export default App
