import UserCard from "./UserCard";

type User = {
  id: number;
  name: string;
  email: string;
  city: string;
};

type UserListProps = {
  users: User[];
  onShowInfo: (name: string) => void;
};

function UserList({ users, onShowInfo }: UserListProps) {
  return (
    <div>
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onShowInfo={onShowInfo}
          color="lightblue"
        />
      ))}
    </div>
  );
}

export default UserList;