import componentsImage from './assets/components.png';
import configImage from './assets/config.png';
import jsxImage from './assets/jsx-ui.png';
import stateMgmtImage from './assets/state-mgmt.png';


export const coreConcepts = [
  { image: componentsImage, title: "Components", description: "Components are the building blocks of any React application." },
  { image: configImage, title: "Configuration", description: "React applications can be configured in various ways to suit different needs." },
  { image: jsxImage, title: "JSX", description: "JSX is a syntax extension for JavaScript that looks similar to XML or HTML." },
  { image: stateMgmtImage, title: "State Management", description: "Managing state in React applications is crucial for creating dynamic user interfaces." }
];

// change array to an object
export const examples = {
  components: {
    id: 'components',
    title: "Components",
    description: "Components are the building blocks of any React application.",
    code:
    `const MyComponent = () => {
  return <div>Hello, World!</div>; 
};`
  },
  jsx: {
    id: 'jsx',
    title: "JSX",
    description: "JSX is a syntax extension for JavaScript that looks similar to XML or HTML.",
    code: "const MyJSXComponent = () => { return <div>Hello, World!</div>; };"
  },
  props: {
    id: 'props',
    title: "Props",
    description: "Props are read-only attributes that are passed to a component.",
    code: "const MyComponent = (props) => { return <div>{props.message}</div>; };"
  },
  state: {
    id: 'state',
    title: "State",
    description: "State is a JavaScript object that holds information about the component.",
    code: "const MyComponent = () => { return <div>{count}</div>; };"
  }
};
