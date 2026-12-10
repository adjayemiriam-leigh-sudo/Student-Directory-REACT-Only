// a user card component that displays the user's name, email, phone, and address
function UserCard({ user, onSelect }) {
  return (
    <div className="card" onClick={onSelect}>
      <h3>{user.name}</h3>
      <p>📧 {user.email}</p>
      <p>📞 {user.phone}</p>
      {/* address is an OBJECT, so it displays the parts it wants to show */}
      <p>
        📍 {user.address.street}, {user.address.city}
      </p>
    </div>
  );
}

export default UserCard;