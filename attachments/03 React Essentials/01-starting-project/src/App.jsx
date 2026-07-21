import { useState } from 'react';

import { coreConcepts, examples } from './data.js';
import Header from './Components/Header.jsx'
import CoreConcept from './Components/CoreConcept.jsx';
import TabButton from './Components/TabButton.jsx';


function App() {
  // Only call Hooks from inside React component functions.
  // Only call Hooks from the top level (not inside an if statement, for example).
  const [activeTab, setActiveTab] = useState();

  let tabContent = <p>Please select a tab.</p>

  if (activeTab) {
    tabContent = (
      // use an empty fragment here because we need to return multiple elements and a single parent element
      <>
        <div id="tab-content">
          <h3>{activeTab.title}</h3>
          <p>{activeTab.description}</p>
          <pre>
            <code>
              {activeTab.code}
            </code>
          </pre>
        </div>
      </>
    );
  }

  function handleSelect(tabObject) {
    if (tabObject) {
      console.log(`${tabObject.title} clicked`);
      setActiveTab(tabObject);
    } else {
      console.log('Tab clicked');
    }


    console.log(activeTab); // This runs before the state is updated and App is re-rendered.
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
            <TabButton
              isActive={activeTab === examples.components} onSelect={() => handleSelect(examples.components)}
            >
              Components
            </TabButton>
            <TabButton
              isActive={activeTab === examples.jsx} onSelect={() => handleSelect(examples.jsx)}
            >
              JSX
            </TabButton>
            <TabButton
              isActive={activeTab === examples.props} onSelect={() => handleSelect(examples.props)}
            >
              Props
            </TabButton>
            <TabButton
              isActive={activeTab === examples.state} onSelect={() => handleSelect(examples.state)}
            >
              State
            </TabButton>
          </menu>
          {tabContent}
        </section>
      </main>
    </div>
  );
}

export default App;
