// props.children is a prop that is always included in props.
export default function TabButton({ children, isActive, onSelect }) {
  // Defining the event handler function inside the component function 
  // will have access to the props and state.


  return (
    <li>
      <button className={isActive ? 'active' : undefined} onClick={onSelect}>
        {children}
      </button>
    </li>
  );
}
