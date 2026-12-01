import React from 'react'
import Navbar from './components/Navbar'
import Card from './components/Card'

const App = () => {
  const imgLinks = [
    "https://images.unsplash.com/photo-1680354463741-060f498a54c6?q=80&w=814&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1795112217094-064c2c385c0f?q=80&w=1157&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "https://images.unsplash.com/photo-1795675231314-537f93b1348e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  ]
  return (
    <div>
      <Navbar />
      <div className="card-container">
        <Card name="Rohan Manav" age={25} img_link={imgLinks[0]}/>
        <Card name="Charlie RM" age={30} img_link={imgLinks[1]}/>
        <Card name="Rohhh" age={28} img_link={imgLinks[2]}/>
      </div>
    </div>
  )
}

export default App