import reactCoreConcepts from '../../assets/react-core-concepts.png';
import './Header.css';

const conceptDescriptions = ['One', 'Two', 'Three'];

const generateRandomInt = (max) => {
  return Math.floor(Math.random() * max);
};


export default function Header() {
  const desc = conceptDescriptions[generateRandomInt(3)];

  return (
    <header>
      <img src={reactCoreConcepts} alt="React Essentials" />
      <h1>"React Essentials"</h1>
      <p>"Fundamental React concepts you will need for almost any app you are going to build!"</p>
    </header>
  );
}
