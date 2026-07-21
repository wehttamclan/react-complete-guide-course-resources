import { coreConcepts } from './data.js';
import Header from './Components/Header.jsx'
import CoreConcept from './Components/CoreConcept.jsx';
import TabButton from './Components/TabButton.jsx';


function App() {
  function handleSelect(tabName) {
    // change the if to a ternary operator
    tabName
      ? console.log(`${tabName} clicked`)
      : console.log('Tab clicked');
  }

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
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton isActive={true} onSelect={() => handleSelect('Components')}>Components</TabButton>
            <TabButton isActive={false} onSelect={() => handleSelect('JSX')}>JSX</TabButton>
            <TabButton isActive={false} onSelect={() => handleSelect('Props')}>Props</TabButton>
            <TabButton isActive={false} onSelect={() => handleSelect('State')}>State</TabButton>
          </menu>
        </section>
      </main>
    </div>
  );
}

export default App;
