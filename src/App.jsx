import { useState } from "react";
import { X } from 'lucide-react'

function App() {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');

  const [task, setTask] = useState([]);

  const submitHandler = (evt) => {
    evt.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);

    setTitle('');
    setDetails('');
  }

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);

    setTask(copyTask);
  }

  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form onSubmit={(evt) => {
        submitHandler(evt);
      }}
        className="flex items-start lg:w-1/2 flex-col items-start gap-4 p-10">
        <h1 className="text-3xl font-bold">Add Notes</h1>

        {/* PEHLA INPUT FOR HEADING */}

        <input
          type='text'
          className='px-5 py-2 w-full font-medium h-20 border-2 outline-none rounded'
          placeholder="Enter Notes Heading"
          value={title}
          // two-way binding
          onChange={(evt) => {
            setTitle(evt.target.value)
          }}
        />

        {/* DETAILED VALA INPUT */}

        <textarea
          type='text'
          className='px-5 py-2 w-full h-32 font-medium border-2 flex items-start flex-row outline-none rounded'
          placeholder='Write Details'
          value={details}
          // two-way binding
          onChange={(evt) => {
            setDetails(evt.target.value)
          }}
        />
        <button className='bg-white active:scale-95 font-medium outline-none w-full text-black px-5 py-2 rounded'>
          Add Note
        </button>
      </form >
      <div className="p-10 lg:w-1/2 lg:border-l-2">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start h-[90%] gap-5 mt-6 h-full overflow-auto">
          {task.map((ele, idx) => (
            <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 pt-9 pb-4 px-4 shrink-0 bg-cover rounded-xl text-black bg-[url('https://www.onlygfx.com/wp-content/uploads/2022/03/realistic-notebook-notepage-paper-background-2-cover.jpg')]">
              <div>
                <h3 className="inline-block coverleading-2.5 text-lg font-bold">{ele.title}</h3>
                <p className="mt-4.5 leading-tight text-sm font-medium text-gray-500">{ele.details}</p>
              </div>
              <button onClick={(idx) => {
                deleteNote(idx)
              }} className="w-full cursor-pointer active:scale-95 bg-red-400 py-1 text-xs rounded font-bold text-white">
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div >
  );
}

export default App;