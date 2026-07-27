import { useState } from 'react';
import { examples } from '../../data.js';
import TabButton from '../TabButton.jsx';
import Section from '../Section.jsx';
import Tabs from '../Tabs.jsx'


export default function Examples() {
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

  let tabButtons = (
    <>
      <TabButton
        key={examples.components.id}
        onSelect={() => handleSelect(examples.components)}
        isActive={activeTab === examples.components}
      >
        {examples.components.title}
      </TabButton>
      <TabButton
        key={examples.jsx.id}
        onSelect={() => handleSelect(examples.jsx)}
        isActive={activeTab === examples.jsx}
      >
        {examples.jsx.title}
      </TabButton>
      <TabButton
        key={examples.props.id}
        onSelect={() => handleSelect(examples.props)}
        isActive={activeTab === examples.props}
      >
        {examples.props.title}
      </TabButton>
      <TabButton
        key={examples.state.id}
        onSelect={() => handleSelect(examples.state)}
        isActive={activeTab === examples.state}
      >
        {examples.state.title}
      </TabButton>
    </>
  )

  return (
    <Section id="examples" title="Examples">
      <Tabs ButtonsContainer="menu"
        buttons={tabButtons}>
        {tabContent}
      </Tabs>
    </Section>
  )
}