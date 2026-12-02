//
//                   __       __
//                  /  \.~~~./  \
//                  \   (   )   /
//             ______'~~~'~'~~~'______
//            |            ||          |
//            |            ||          |
//            |____________||__________|
//            |            ||          |
//            |            ||          |
//            |            ||          |
//            |____________||__________|
//
//   Falinn glaðningur: Jólapakkinn.
//   Þrjú kex á dag. Þessi pakki telst ekki með.
//

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/fonts.css';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Falinn glaðningur: kveðja í console fyrir þá sem kíkja undir húddið
console.log(
  '%c' + String.raw`
      _______
     |       |
   __|_______|__
     ( o   o )
    (    >    )
     ( '~~~' )
\\  .~(  o  )~.  //
 \\/  (  o  )  \//
      (  o  )
    (    o    )
     '~~~~~~~'
` + '\n\n%cGleðileg jól! Þú fannst falinn glaðning í kóðanum. Fleiri leynast í Jólahorninu.',
  'color:#e2b865;font-family:ui-monospace,monospace;line-height:1.25',
  'font-size:13px',
);
