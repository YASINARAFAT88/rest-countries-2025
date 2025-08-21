import React, { useState } from 'react';
import './Country.css'

const Country = ({country, handleVisitedCountries, handleVisitedFlags}) => {
    const {name, flags , cca3} = country;
    const [visited, setVisited] = useState(false)
    // console.log(handleVisitedCountries)
    return (
        <div className={`country ${visited ? 'visited' : 'going'}`}>
            <h2>Name: {name.common}</h2>
            <img src={flags.png} alt="" />
            <h3>{name.official}</h3>
            <p>{cca3}</p>
            <button onClick={()=> handleVisitedFlags(country)}>Add Flag</button>
            <button onClick={()=>handleVisitedCountries(country)}>Mark Visited</button> <br />
            <button onClick={()=>setVisited(!visited)}>{visited ? 'Visited' : 'Going'}</button> 
            {visited ? 'i have visited' : 'I Want Visit'}
        </div>
    );
};

export default Country;