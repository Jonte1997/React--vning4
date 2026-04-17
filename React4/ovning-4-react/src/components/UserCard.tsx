type User = {
  id: number;
  name: string;
  email: string;
  city: string;
};

type UserCardProps = {
  user: User;
  onShowInfo: (name: string) => void;
  color: string;
};

function UserCard({ user, onShowInfo, color }: UserCardProps) {
  return (
    <div style={{ backgroundColor: color }}>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Stad: {user.city}</p>

      {(user.city === "Stockholm" ||
        user.city === "Göteborg" ||
        user.city === "Malmö") && <p>Bor i storstad</p>}

      <button onClick={() => onShowInfo(user.name)}>
        Visa info
      </button>
    </div>
  );
}

export default UserCard;