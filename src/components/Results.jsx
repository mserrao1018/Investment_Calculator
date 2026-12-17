import { formatter } from '../util/investment.js';

export default function Results({results, initialInvestment}){
    let rows = [];
    let totalInterest = 0;

    for (const result of results) {

        totalInterest += result.interest;
        const totalAmountInvested = initialInvestment + result.annualInvestment * result.year;

        rows.push(
            <tr key={result.year}>
                <td>{result.year}</td>
                <td>{formatter.format(result.valueEndOfYear)}</td>
                <td>{formatter.format(result.interest)}</td>
                <td>{formatter.format(totalInterest)}</td>
                <td>{formatter.format(totalAmountInvested)}</td>
                </tr>
            )
    };

    return(
        <table id="result"> 
        {/* creates table */}
            <thead> 
            {/* creates header */}
                <tr> 
                {/* creates row for header */}
                    <th>Year</th>
                    <th>Investment Value</th>
                    <th>Interest (Year)</th> 
                    <th>Total Interest</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>
            <tbody>
                {rows}
            </tbody>
        </table>
    );
}