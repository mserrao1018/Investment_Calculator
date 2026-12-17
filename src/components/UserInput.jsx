export default function UserInput({userInput, onChange}){
    return(
        <section id="user-input"> {/* creates green box */}
            <div className="input-group"> {/* creates first row for II and AI */}
                <p> {/* wrapper for II */}
                    <label>Initial Investment</label>
                    <input type="number" name="initialInvestment" value={userInput.initialInvestment} onChange={onChange}></input>
                </p>
                
                <p> {/* wrapper for AI */}
                    <label>Annual Investment</label>
                    <input type="number" name="annualInvestment" value={userInput.annualInvestment} onChange={onChange}></input>
                </p>
            </div>
            <div className="input-group"> {/* creates second row for ER and D */}
                <p> {/* wrapper for ER */}
                    <label>Expected Return</label>
                    <input type="number" name="expectedReturn" value={userInput.expectedReturn} onChange={onChange}></input>
                </p>

                <p> {/* wrapper for D */}
                    <label>Duration</label>
                    <input type="number" name="duration" value={userInput.duration} onChange={onChange}></input>
                </p>
            </div>
        </section>
    );
}