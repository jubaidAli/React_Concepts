import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];


function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  )
}

function Header() {
  // const style = { color: 'red', fontSize: '48px', textTransform: 'uppercase'}
  const style = {}
  return (
    <header className="header">
      <h1 style = {style}>Fast React Pizza Co.</h1>
    </header>
  )
}

function Menu () {
  const numPizzas = pizzaData.length;
  // React fragment is used to group multiple elements without adding extra nodes to the DOM
  return (
    <main className="menu">
      <h2> Our Menu </h2>
      
      {numPizzas > 0 ? (
       <>
        <p> 
          Authentic Italian cuisine. 6 creative dishes to choose from. 
          All from our stone oven, all organic, all delicious. 
        </p>

        <ul className ="pizzas">
          {pizzaData.map(pizza => (
            <Pizza 
              key={pizza.name}
              name={pizza.name} 
              ingredients = {pizza.ingredients}
              photoName={pizza.photoName}
              price={pizza.price}
              soldOut={pizza.soldOut}
            />
          ))}
          </ul>
          </>
        ) : (
          <p> We're still working on our menu. Please come back later :) </p>
        )}
          
        


        {/* <Pizza 
          name='Pizza Spinaci' 
          ingredients = 'Tomato, mozarella, spinach, and ricotta cheese'
          photoName='pizzas/spinaci.jpg'
          price={10}
        />
        <Pizza 
          name='Pizza Funghi' 
          ingredients = 'Tomato, mozarella, mushrooms, and onion'
          photoName='pizzas/funghi.jpg'
          price={12}
        /> */
          // lets render the pizza list dynamically
        }
      </main>
    )
  }
  
  function Pizza({ name, ingredients, photoName, price, soldOut }) {
    // if (soldOut) return null;

    return (
      // here we use template literals to dynamically set the class name based on soldOut status
      <li className={`pizza ${ soldOut ? 'sold-out' : '' }`}>
        <img src={photoName} alt={name}/> 
        <div>
          <h3>{name}</h3>
          <p>{ingredients}</p>
          {/* {soldOut ? <span className="sold-out">SOLD OUT</span> : <span>{price} </span>} */}
          <span>{soldOut ? 'SOLD OUT' : price}</span>

        </div>
      </li>
    )
  }

  function Footer () {
    const hour = new Date().getHours()
    const openHour = 12
    const closeHour = 22
    const isOpen = hour >= openHour && hour <= closeHour


  return (
    <footer className="footer">
      {/* {new Date().toLocaleTimeString()}  */}

      {isOpen ?  (
        <Order closeHour = {closeHour}/>
      ) : (
        <p> We're happy to welcome you between {openHour}:00 and {closeHour}:00. </p>
      )}
    </footer>
  )
  // return React.createElement("footer", null, "We're currently open!")
}

function Order({ closeHour }) {
  return (
    <div className="order">
      <p> We're open until {closeHour}:00. Come visit us or order online. </p> 
      <button className="btn">Order</button>
    </div>
  )
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<React.StrictMode><App /></React.StrictMode>);

