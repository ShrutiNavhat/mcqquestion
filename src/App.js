import {useState} from 'react';
import "./App.css"


function App() {
  const [topic ,setTopic]=useState("")
  const [question , setQuestion]=useState(5);
  const [level ,setLevel]=useState("easy");
  const [loading ,setLoading]=useState(false);

  function sub(){
    if (!topic){
      alert("Please enter the topic")
    }
    setLoading(true)
  }
  

  return (
    <div className="App" 
    >
        <h3>MCQ Question</h3>
        <input className="topic-input"
        type="text"
        placeholder='enter the topic'
        id={topic}
        setTopic={(e)=>setTopic(e.target.value)}
       ></input>
       <input className="topic-input"
         type="number"
         placeholder="enter the number"
         id={question}
        setQuestion={(e)=>setQuestion(e.target.value)}

       >
      </input>
      <input className="topic-input"
        type="text"
        placeholder="enter the level"
        id={level}
        setLevel={(e)=>setLevel(e.target.value)}

      >
      </input>
      <button
      id={loading}
      onClick={()=>setLoading({topic,question,level})} 
      ></button>
    </div>
  );
}

export default App;
