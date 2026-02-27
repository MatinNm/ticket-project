import { useState } from 'react'
import './App.css'
import img1 from './images/pattern-circle.svg'
import img2 from './images/pattern-circle.svg'
import img3 from './images/pattern-lines.svg'
import img4 from './images/pattern-squiggly-line-bottom-desktop.svg'
import img5 from './images/pattern-squiggly-line-top.svg'
import img6 from './images/pattern-ticket.svg'
import icon1 from './images/logo-full.svg'
import icon2 from './images/icon-upload.svg'
import icon3 from './images/icon-info.svg'
<link rel="stylesheet" href="mycustomfont.css" />
function App() {

  return (
    <>
     <div className="hero">
      <img src={img1} alt="circle top left" className=" circle-tl" />
      <img src={img2} alt="circle bottom left" className=" circle-bl" />
      <img src={img3} alt="lines right" className=" lines-right" />
      <img src={img4} alt="squiggle bottom" className=" squiggle-bottom" />
      <img src={img5} alt="squiggle top" className=" squiggle-top" />

      <header><img src={icon1} alt="icon header" className=" header"/></header>

      <p className=' p1'>Your Journy to coding conf <br/> 2026 right here!</p>

      <p className=' p2'>secure your spot at next years biggest coding conference.</p>

      <form >
        
      <label className=" label1">Upload Avatar <br />
      <input type="file" id="file-upload" />
      <p style={{ color: 'silver', fontSize: '10px', wordSpacing: '4px',}}><img src={icon3} alt="icon3" style={{position:'static',width:'15px'}} /> upload your photo(jpg or png, max size: 500KB)</p>
      <img src={icon2} alt="icon2" /></label>
       
      <label className=" label2">Full name <br />
      <input type="text" id="input2"  required/></label>
    
      <label className=" label3">Email Address <br />
      <input type="text" id="input3"  required/></label>

      <label className=" label4">Github username <br />
      <input type="text" id="input4" required/></label>

      <button type='submit' onClick={handleSubmit}>Generate my ticket</button>
      </form>
    </div>
    </>
  )
}

export default App
