import Card from "react-bootstrap/Card";

function Player({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image,
}) {
  return (
    <Card style={{ width: "18rem", margin: "20px" }}>
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        style={{ height: "300px", objectFit: "cover" }}
      />

      <Card.Body>
        <Card.Title>{name}</Card.Title>

        <Card.Text>
          <strong>Team:</strong> {team}
          <br />

          <strong>Nationality:</strong> {nationality}
          <br />

          <strong>Jersey Number:</strong> {jerseyNumber}
          <br />

          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/300",
};

export default Player;