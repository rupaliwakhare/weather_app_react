
import React,{useState} from 'react'

const SearchBar = ({setCity}) => {
    const [input,setInput] = useState(" ")

    const handleSearch = ()=>{
        event.preventDefault()
        setCity(input)
    }


  return (
    <div 
        style={{marginTop:"40px", marginLeft:"600px",padding:"10px"}}
        >
      <form onSubmit={handleSearch}>
        <label>Search City : </label>
        <input type="text" placeholder='Enter City'
         value={input}
         onChange={(el)=>setInput(el.target.value)}
         />
       

      </form>
    </div>
  )
}

export default SearchBar
