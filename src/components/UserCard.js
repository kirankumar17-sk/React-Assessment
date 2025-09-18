import React from "react";
import { Card } from "react-bootstrap";

function UserCard({ user }) {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <Card>
      <Card.Img variant="top" src={avatarUrl} alt={user.username} />
      <Card.Body>
        <Card.Title>{user.name}</Card.Title>
        <Card.Text>
          <strong>Email:</strong> {user.email} <br />
          <strong>Phone:</strong> {user.phone} <br />
          <strong>Website:</strong> {user.website} <br />
          <strong>Company:</strong> {user.company.name} <br />
          <strong>Address:</strong> {user.address.street}, {user.address.city}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default UserCard;
