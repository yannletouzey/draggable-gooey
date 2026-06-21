import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import './style.css'

gsap.registerPlugin(Draggable);

function App() {

  const box1Ref = useRef(null);
  const box2Ref = useRef(null);

  useEffect(() => {
    Draggable.create(box1Ref.current, {
      type: 'x,y',
      bounds: window,
    });

    Draggable.create(box2Ref.current, {
      type: 'x,y',
      bounds: window,
    });
  }, []);

  const boxStyle = {
    width: 100,
    height: 100,
    position: 'absolute',
    cursor: 'grab',
  };

  return (
    <>
      <h1>Drag the letters</h1>
      <svg xmlns="http://www.w3.org/2000/svg" version="1.1">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
          </filter>
        </defs>
      </svg>

      <div className="demo">
        <div className="draggables">
          <div className="drag one" ref={box1Ref}></div>
          <div className="drag two" ref={box2Ref}></div>
        </div>
        {/* <div className="box"></div> */}
      </div>
    </>
  )
}

export default App
