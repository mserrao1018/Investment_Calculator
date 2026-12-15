import { useState } from 'react';
import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';

export default function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 0,
    annualInvestment: 0,
    expectedReturn: 0,
    duration: 0,
  });

  function handleChange(event) {
    const inputIdentifier = event.target.name;
    const newValue = Number(event.target.value);

    setUserInput((prevUserInput) => ({
      ...prevUserInput,
      [inputIdentifier]: newValue,
    }));
  }

  return (
    <>
      <Header/>
      <UserInput userInput={userInput} onChange={handleChange} />
    </>
  );
}


