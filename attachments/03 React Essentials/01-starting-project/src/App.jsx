import reactCoreConcepts from './assets/react-core-concepts.png'
import { coreConcepts } from './data.js';


const conceptDescriptions = ['One', 'Two', 'Three'];

const generateRandomInt = (max) => {
  return Math.floor(Math.random() * max);
};

function Header() {
  const desc = conceptDescriptions[generateRandomInt(3)];

  return (
    <header>
      <img src={desc} alt="React Essentials" />
      <h1>"React Essentials"</h1>
      <p>"Fundamental React concepts you will need for almost any app you are going to build!"</p>
    </header>
  );
}

function CoreConcept({ image, title, description }) {
  return (
    <li>
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </li>
  );
}

function App() {
  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <ul>
            {coreConcepts.map((concept) => (
              <CoreConcept
                key={concept.id}
                image={concept.image}
                title={concept.title}
                description={concept.description}
              />
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
