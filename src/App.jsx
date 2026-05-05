import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section1/Section2/Section2'

function App() {
  const users=[
    {
      img:'https://media.istockphoto.com/id/2262484763/photo/businesswoman-presenting-new-ideas-to-the-audience.jpg?s=1024x1024&w=is&k=20&c=Wx-CclX-UXckyeUxyffIR1wpYOaKNZrPHCQ9C35_f88=',
      intro:' ',
      color:'royalblue',
      tag:'Satisfied'
    },
    {
      img:'https://media.istockphoto.com/id/1309076873/photo/young-business-woman-stock-photo.jpg?s=1024x1024&w=is&k=20&c=gxvca_h8Xb3LRDy929uTK2Tba-CKXPi6Mm4EKd76R3o=', 
      tag:'Underserved' , 
      color:'orange',
      intro:''
    },
    {
      img:'https://images.unsplash.com/photo-1575089976121-8ed7b2a54265?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
       intro:'  ', 
       color:'lightgreen',
       tag:'Underbanked'
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
   <Section2/>
    </div>
  )
}

export default App