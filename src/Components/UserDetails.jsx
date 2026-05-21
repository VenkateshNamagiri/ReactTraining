import React from 'react'
import { useParams } from "react-router-dom";

export default function UserDetails() 
{
  const { id } = useParams();
//   const [user, setUser] = useState([]);
  
//     useEffect(() => {
//       fetch("https://jsonplaceholder.typicode.com/users")
//         .then((res) => res.json())
//         .then((data) => {
//           setUser(data);
//         });
//     }, []);

  return (
    <div>
      <h2>User ID-----{id}</h2>
      
      {/* <h2>{user.name}</h2>

        <p>
          <strong>Username:</strong> {user.username}
        </p> */}
      

    </div>
  )
}
