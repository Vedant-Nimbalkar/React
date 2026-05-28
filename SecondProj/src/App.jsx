import './App.css'
import Card from './Component/Card';
function App() {
let detail = [
  {
    name: "Rai",
    desc: "aaaaaaaaaaaaaaaabc",
    age: 34,
    image: "https://www.loremfaces.net/96/id/5.jpg"
  },
  {
    name: "Suresh",
    desc: "xxxxxxxxxxxxxxxxxxyz",
    age: 43,
    image: "https://www.loremfaces.net/96/id/2.jpg"
  },
    {
    name: "Ramesh",
    desc: "aaaaaaaaaaaaaaaabc",
    age: 34,
    image: "https://www.loremfaces.net/96/id/3.jpg"
  },
  {
    name:"Atul",
    desc:"uytrertyuiuytr",
    age:46,
    image: "https://www.loremfaces.net/96/id/4.jpg"


  },
  {
    name:"Sagar",
    desc:"654323456",
    age:36,
    image: "https://www.loremfaces.net/96/id/5.jpg"
  }


]

  return (
    <>
    <section id='super'>
      {
        detail.map((s,index) =><Card key={index} data={s}/>)
      }
    </section>
    </>
  )
}

export default App