import { useEffect, useState } from "react";
import UserCard from "./UserCard.jsx";

function App() {
  const [users, setUsers] = useState([]);

  const url =
    "https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=10";
  const options = { method: "GET", headers: { accept: "application/json" } };

  useEffect(() => {
    const userData = async () => {
      try {
        const response = await fetch(url, options);
        const data = await response.json();
        setUsers(data.data.data);
        console.log(data.data.data);
        
      } catch (error) {
        console.error(error);
      }
    };
    userData();
  }, []);

  return <div className="p-10 bg-[#161515] min-h-screen text-center">
  <h1 className="text-6xl font-bold mb-10 text-yellow-500">Random Users</h1>
  <div className="flex flex-wrap gap-10">
    {users.map((user)=>(<UserCard key={user.id} user={user}/>))}
  </div>
  </div>;
}

export default App;
