import React, { useEffect, useState } from "react";

import axios from "axios";

const QuoteBox = () => {
  const [quote, setQuote] = useState("Fetching inspiring message...");

  useEffect( () => {
    async function fetchQuote() {
        try{
            let res= await axios.get("https://dummyjson.com/quotes/random")


            // console.log(res.data); 
            setQuote(`${res.data.quote} — ${res.data.author}`);
        }
        catch{
          setQuote("Believe you are strong and you will be 💛");
        }   
    }
    
    fetchQuote();
     
  }, []);

  return <p className="quote">" {quote} "</p>;
};

export default QuoteBox;
