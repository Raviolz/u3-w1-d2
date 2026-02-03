import fantasyBooks from "../assets/data/fantasy.json"
import { Container, Row, Col, Card, Button } from "react-bootstrap"

const LibraryBooks = () => {
  return (
    <Container>
      <Row>
        {fantasyBooks.map((book) => {
          return (
            <Col key={book.asin} xs={12} sm={6} md={4} lg={3} className=" mb-5">
              <Card className="h-100 ">
                <Card.Img variant="top" src={book.img} className="book-img" />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{book.title}</Card.Title>
                  <Card.Text>Some quick example text to build on the card title and make up the bulk of the card's content.</Card.Text>
                  <Button variant="primary" className="mt-auto">
                    Go somewhere
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          )
        })}
      </Row>
    </Container>
  )
}
export default LibraryBooks
