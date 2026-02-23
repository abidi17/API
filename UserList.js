import { useState, useEffect } from "react";
import axios from "axios"; 
import "./new.css";
import  ProfileCard from "./ProfileCard"
function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading users...</p>;

  return (
    <div>
      <h2>Users List</h2>
      {listOfUser.map((user) => (
        <div key={user.id} style={{ border: "1px solid gray", margin: "5px", padding: "5px" }}>
          <p><strong>{user.name}</strong></p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}

export default UserList;