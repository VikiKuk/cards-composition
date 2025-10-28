import { Card } from "./components/Card.jsx";

export default function App() {
  return (
    <div className="container py-5 d-flex flex-column align-items-center">
      <Card imageSrc="https://placehold.co/286x180?text=Image+cap" className="mb-4">
        {/* Весь контент (заголовок, текст, кнопка) передаётся как children */}
        <h5 className="card-title">Card title</h5>
        <p className="card-text">
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </p>
        <a href="#" className="btn btn-primary">
          Go somewhere
        </a>
      </Card>

      <Card> 
        <h5 className="card-title">Special title treatment</h5>
        <p className="card-text">
          With support text below as a natural lead-in to additional content
        </p>
        <a href="#" className="btn btn-primary">
          Go somewhere
        </a>
      </Card>
    </div>
  );
}