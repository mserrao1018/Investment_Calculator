import { useState } from 'react';
import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import { calculateInvestmentResults } from './util/investment.js';
import Results from './components/Results.jsx';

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

  const results = calculateInvestmentResults(userInput);

  return (
    <>
      <Header/>
      <UserInput userInput={userInput} onChange={handleChange} />
      {userInput.duration < 1 && userInput.duration !== 0 ? (<p>Invalid duration. Must be greater than or equal to 1.</p>) : (<Results results={results} initialInvestment={userInput.initialInvestment} />)}
    </>
  );
}


