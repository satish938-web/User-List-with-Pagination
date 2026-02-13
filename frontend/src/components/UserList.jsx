import axios from "axios";
import { useEffect, useState } from "react";

export const UserList = () => {

  const [users, setusers] = useState([]);
  const [page, setpage] = useState(1);
  const [totalpages, settotalpages] = useState(1);
  const [limit, setlimit] = useState(10);
  const [search, setsearch] = useState("");
  const [loading, setloading] = useState(false);
  const [error, seterror] = useState("");

  const fetusers = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/users?page=${page}&limit=10`
      );

      setusers(res.data.users);
      console.log(res.data);
      settotalpages(res.data.totalUser);

    } catch (err) {
        seterror("something went wrong");
        console.log(err);
    }
    finally{
        setloading(false);
    }
  };

  useEffect(() => {
    fetusers();
  }, [page,limit,search]);

  //  create page numbers
  const pageNumbers = [...Array(totalpages).keys()].map(n => n + 1);

  return (
    <div>

      <h2>User list</h2>

      

      {users.map((u) => (
        <div key={u._id}>
          {u.name} - {u.email}
        </div>
      ))}

      {/* Prev Button */}
      <button
        disabled={page === 1}
        onClick={() => setpage(p => p - 1)}
      >
        Prev
      </button>

      {/* Page Numbers */}
      {pageNumbers.map(num => (
        <button
          key={num}
          onClick={() => setpage(num)}
          style={{
            margin: "5px",
            fontWeight: page === num ? "bold" : "normal"
          }}
        >
          {num}
        </button>
      ))}

      {/* Next Button */}
      <button
        disabled={page === totalpages}
        onClick={() => setpage(p => p + 1)}
      >
        Next
      </button>

    </div>
  );
};
