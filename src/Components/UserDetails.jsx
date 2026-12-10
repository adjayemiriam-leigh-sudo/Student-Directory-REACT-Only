//the user details component is a popup that shows the details of a user when their card is clicked
function UserDetails({ user, onClose }) {
  return (
    // Clicking the dark background closes the popup
    <div className="overlay" onClick={onClose}>
      {/* stopPropagation stops a click INSIDE the box from also
          reaching the background, otherwise the popup would close
          every time you click on it */}
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{user.name}</h2>
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
        <p>
          <strong>Address:</strong> {user.address.suite}, {user.address.street},{" "}
          {user.address.city}, {user.address.zipcode}
        </p>
        {/* school is an object, school.name is used */}
        <p><strong>School:</strong> {user.school}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default UserDetails;