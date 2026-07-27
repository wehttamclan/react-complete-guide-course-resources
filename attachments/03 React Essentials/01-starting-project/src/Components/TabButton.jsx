// props.children is a prop that is always included in props.
export default function TabButton({ children, isActive, onSelect }) {

  return (
    <li>
      <button className={isActive ? 'active' : undefined} onClick={onSelect}>
        {children}
      </button>
    </li>
  );
}
