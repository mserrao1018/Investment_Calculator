export default function UserInput({userInput, onChange}){
    return(
        <section id="user-input"> {/* creates green box */}
            <div className="input-group"> {/* creates first row for II and AI */}
                <p> {/* wrapper for II */}
                    <label></label>
                    <input></input>
                </p>
                
                <p> {/* wrapper for AI */}
                    <label></label>
                    <input></input>
                </p>
            </div>
            <div className="input-group"> {/* creates second row for ER and D */}
                <p> {/* wrapper for ER */}
                    <label></label>
                    <input></input>
                </p>

                <p> {/* wrapper for D */}
                    <label></label>
                    <input></input>
                </p>
            </div>
        </section>
    );
}