import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "./components/Loader";
import UserCard from "./components/UserCard";
import { Container, Row, Col } from "react-bootstrap";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <Container className="my-4">
      <h1 className="text-center mb-4">User Profiles</h1>
      <Row>
        {users.map(user => (
          <Col key={user.id} md={4} className="mb-4">
            <UserCard user={user} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default App;
