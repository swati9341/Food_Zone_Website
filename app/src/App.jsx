import { useEffect } from 'react';
import { useState } from 'react';
import styled from 'styled-components';
const BASE_URL="http://localhost:9000/";


const App = () => {
  const[data,setData]=useState(null);
  const[loading,setloading]=useState(false);
  const[error,seterror]=useState(null);
  useEffect(() =>
    {
  const fetchFoodData = async()=>
  {
    setloading(true);
    try {
    const response = await fetch (BASE_URL);

    const json =  await response.json();
    setloading(false);
    setData(json);
    }
    catch(error){
      seterror("unable to fetch data");
    
    }
  };
  fetchFoodData();

  },[]);
  console.log(data);
  
  if(error)
 return<div>{error}</div>
 if(loading)
  return<div>Loading...</div>
  return (
    <Container>
      <TopContainer>
        <div className='logo'>
          <img src='/logo.svg' alt='Top Logo' />
        </div>
        <div className='search'>
          <input placeholder='Search for food...' />
        </div>
      </TopContainer>
      <FilterContainer>
        <Button>All</Button>
        <Button>BreakFast</Button>
        <Button>Lunch</Button>
        <Button>Dinner</Button>
      </FilterContainer>
      <searchresult/>
    
    </Container>
  );
};

export default App;

const Container = styled.div`
  background-color: #323334;
  max-width: 1200px; /* Corrected: no space */
  margin: 0 auto;
`;

const TopContainer = styled.section`
  min-height: 140px;
  display: flex;
  justify-content: space-between;
  padding: 16px;
  align-items: center;

  .search {
    input {
      background-color: transparent;
      border: 1px solid red;
      color: white;
      border-radius: 5px;
      height: 40px;
      font-size: 16px;
      padding: 0 10px;
    }
  }
`;

const FilterContainer = styled.section`
  display: flex;
  justify-content: center;
  gap: 12px;
  padding:40px;
`;

const Button = styled.button` /* Corrected: capitalized */
  background-color: red;
  border-radius: 5px;
  padding: 6px 12px;
  border: none;
  color: white;
`;
const FoodCardContainer = styled.section`
  background-image: url("/bg.png");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  height: 100vh;
  width: 100%;
`;


