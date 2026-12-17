import { useState } from 'react';
import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import { calculateInvestmentResults } from './util/investment.js';
import Results from './components/Results.jsx';

export default function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: '',
    annualInvestment: '',
    expectedReturn: '',
    duration: '',
  });

  function handleChange(event) {
    const inputIdentifier = event.target.name;
    const newValue = event.target.value;

    setUserInput((prevUserInput) => ({
      ...prevUserInput,
      [inputIdentifier]: newValue,
    }));
  }

  const results = calculateInvestmentResults({
    initialInvestment: Number(userInput.initialInvestment),
    annualInvestment: Number(userInput.annualInvestment),
    expectedReturn: Number(userInput.expectedReturn),
    duration: Number(userInput.duration),
  });

  return (
    <>
      <Header/>
      <UserInput userInput={userInput} onChange={handleChange} />
      {userInput.duration < 1 && userInput.duration !== '' ? (<p>Invalid duration. Must be greater than or equal to 1.</p>) : (<Results results={results} initialInvestment={Number(userInput.initialInvestment)} />)}
    </>
  );
}


