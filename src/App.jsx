import React, { useState } from 'react'

const App = () => {

  const [note, setNote] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  function submitHandler(e){
      e.preventDefault()
      console.log("form submitted")

      const copyTask = [...task]
      copyTask.push({note,details})
      setTask(copyTask)

      setNote('')
      setDetails('')
  }

  function deleteNote(idx){
    const copyTask = [...task]

    copyTask.splice(idx,1)

    setTask(copyTask)
  }

  return (
    <div className="bg-black min-h-screen w-full px-5 py-10">
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className="bg-white w-full h-90 rounded-2xl px-5 py-10">
        <div>
          <input
            className="text-2xl w-full h-15 border-2 rounded-2xl text-black px-3 "
            type="text"
            placeholder="Enter the note"
            value={note}
            onChange={(e) => {
                setNote(e.target.value)
            }}
          />
          <textarea
            className="w-full h-[150px] text-2xl resize-none border-2 rounded-2xl p-3 mt-2"
            placeholder="Enter the details"
            value={details}
            onChange={(e) => {
              setDetails(e.target.value)
            }}  
          ></textarea>
          <button className="text-2xl bg-green-400 rounded-2xl px-6 py-4 mt-2 active:scale-90 cursor-pointer">
            Add note
          </button>
        </div>
      </form>
      <div className="flex flex-wrap">
        {task.map(function (elem,idx){
          return (
            <div key={idx} className="h-[250px] w-[170px] bg-white mt-8 rounded-2xl px-2 py-4 relative mr-5">
              <h1 className="font-bold text-lg mb-2">{elem.note}</h1>
              <p>
                {elem.details}
              </p>
              <button onClick={() => {
                deleteNote(idx)
              }} className="bg-red-600 text-white rounded-2xl text-lg px-5 py-1 absolute bottom-2 ml-6 active:scale-90 cursor-pointer">
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App