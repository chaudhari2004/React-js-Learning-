// import { useState } from 'react';

// function App() {


// const[user,setuser]=useState([]);

// function getData(){
//   fetch("https://jsonplaceholder.typicode.com/users")
//   .then(res=>res.json())
//   .then(data=>setuser(data));
// }


//   return (
//     <div>

// <h1>Fetch Data</h1>
// <button onClick={getData}>Get Data
//  </button>

//  {user.map(user=>(
//   <h3 key={user.id}> {user.name} {user.email} {user.username}</h3>
//  ))}

//     </div>
//   );
// }

// export default App


/* ---- Using async/await------------- */

import { useState } from 'react';

function App() {

  const [user, setuser] = useState([]);

  async function getData() {

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const data = await response.json();

    setuser(data);
  }

  return (
    <div>
  

      <h1>Fetch Data</h1>

      <button onClick={getData}>
        Get Data
      </button>

      {user.map((u) => (
        <div key={u.id}>
        <hr></hr>
          <h3>{u.name}</h3>
          
          <p>{u.email}</p>
          <p>{u.phone}</p>
        </div>
      ))}

    </div>
  );
}

export default App;
