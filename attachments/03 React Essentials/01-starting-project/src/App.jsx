import { coreConcepts } from './data.js';
import Header from './Components/Header.jsx'
import CoreConcept from './Components/CoreConcept.jsx';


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
