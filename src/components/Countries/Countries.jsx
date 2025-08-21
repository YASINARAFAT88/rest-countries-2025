import React, { useEffect, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = () => {
    const [countries, setCountries] = useState([])
    const [visitedCountries, setVisitedCountries] = useState([])
    const [visitedFlags, setVisitedFlags] = useState([])
    useEffect(() =>{
        fetch('https://restcountries.com/v3.1/all?fields=name,cca2,cca3,idd,flags')
        .then(res => res.json())
    .then(data => setCountries(data))
    },[])

    const handleVisitedCountries = country =>{
        const newVisitedCountry = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountry) 
    }

    const handleVisitedFlags = flags =>{
        const newVisitedFlag = [...visitedFlags, flags]
        setVisitedFlags(newVisitedFlag)
    }

    return (
        <div>
            <h2>{countries.length}</h2>
            {/* Handle Visited Country */}
            <div>
                <h3>Visited: {visitedCountries.length} Country</h3>
                <ol>
                    {
                        visitedCountries.map((country) =><li>{country.name.common}</li>)
                    }
                </ol>
            </div>
            <div className='flag-container'>
                    {
                        visitedFlags.map(flag => <img src={flag.flags.png}></img>)
                    }
            </div>
            <div className='countries-container'>
                {/* Display Countries */}
                {
                countries.map(country => <Country
                country={country}
                key={country.cca3}
                handleVisitedCountries={handleVisitedCountries}
                handleVisitedFlags={handleVisitedFlags}
                ></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;