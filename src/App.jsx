import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [data, setdata] = useState('')
  const [isUpperCase, setIsUpperCase] = useState(false);

  const caplock = () => {
    if (isUpperCase) {
      setdata(data.toLowerCase());
    } else {
      setdata(data.toUpperCase());
    }
    setIsUpperCase(!isUpperCase);
  };

  return (
    <>
      <div className="mainbox">
        <form action="">
          <input type="text" value={data} className='inputbox' readOnly/>
          <div>
            <input type="button" value="`" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="1" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="2" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="3" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="4" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="5" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="6" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="7" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="8" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="9" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="0" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="-" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="=" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="backspace" onClick={e => setdata(data.slice(0, -1))} />
            <input type="button" value="home" />
          </div>
          <div>
            <input type="button" value="tab" />
            <input type="button" value="q" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="w" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="e" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="r" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="t" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="y" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="u" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="i" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="o" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="p" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="[" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="]" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="\"  onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="pg up" />
          </div>
          <div>
            <input type="button" value="cap lock" className='caplock' onClick={caplock}/>
            <input type="button" value="a" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="s" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="d" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="f" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="g" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="h" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="j" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="k" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="l" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value=";" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="'" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="enter" className='enter' />
            <input type="button" value="pg dn" />
          </div>
          <div>
            <input type="button" value="shift" className='shift' />
            <input type="button" value="z" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="x" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="c" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="v" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="b" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="n" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="m" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="," onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="." onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="/" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="shift" className='shift' />
            <input type="button" value="end" />
          </div>
          <div>
            <input type="button" value="ctrl" />
            <input type="button" value="fn" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="clear all" onClick={e => setdata('')}/>
            <input type="button" value="alt" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value=" " className='space' onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value="alt" />
            <input type="button" value="ctrl" />
            <input type="button" value="<" onClick={e => setdata(data + e.target.value)}/>
            <input type="button" value=">" onClick={e => setdata(data + e.target.value)}/>
          </div>

        </form>
      </div>
    </>
  )
}

export default App
