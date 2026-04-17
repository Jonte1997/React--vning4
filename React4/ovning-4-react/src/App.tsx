import UserList from "./components/UserList";

type User = {
  id: number;
  name: string;
  email: string;
  city: string;
};

const users: User[] = [
  {
    id: 1,
    name: "Jonte",
    email: "Jonte@email.com",
    city: "Stockholm"
  },
  {
    id: 2,
    name: "Kalle Johansson",
    email: "Johansson@gmail.com",
    city: "Västerås"
  },
  {
    id: 3,
    name: "Angerboda",
    email: "A.b@gmail.com",
    city: "Uppsala"
  }
];

function handleShowInfo(name: string) {
  alert(name);
}

function App() {
  
return ( 
  <div>
    <h1>Användarlista</h1>
    <UserList users={users} onShowInfo={handleShowInfo} />
  </div>
);
}

export default App;