import React, { useContext } from "react";
import ContextButton from "./ContextButton";
import { Pass } from "../App";

export default function ContextField() {
  const { data } = useContext(Pass);
  return (
    <div>
      <label htmlFor="">Name: </label>
      <input type="text"  name="name" value={data.name} placeholder= "Enter a Name"/> <br /><br />


      <label htmlFor="">Email: </label>
      <input type="text" name="email" value={data.email} placeholder= "Enter a Email"/> <br /><br />


      <label htmlFor="">Phone Number: </label>
      <input type="text" name="phoneNumber" value={data.phoneNumber} placeholder= "Enter a phone number"/> <br /><br />


      <label htmlFor="">Password: </label>
      <input type="password" name="password" value={data.password} placeholder= "Enter a Password"/> <br /><br />


      <label htmlFor="">Confirm Password: </label>
       <input type="password" name="confirmPassword" value={data.confirmPassword} placeholder= "Enter a confirm password"/> <br /><br />


      <label htmlFor="">Address: </label>
      <input type="text" name="address" value={data.address} placeholder= "Enter a address"/> <br /><br />


      <label htmlFor="">City: </label>
      <input type="text" name="city" value={data.city} placeholder= "Enter a city"/> <br /><br />


      <label htmlFor="">State: </label>
      <input type="text" name="state" value={data.state} placeholder= "Enter a state"/> <br /><br />


      <label htmlFor="">Country: </label>
      <input type="text" name="country" value={data.country} placeholder= "Enter a country"/> <br /><br />


      <label htmlFor="">Zip Code: </label>
       <input type="text" name="zipCode" value={data.zipCode} placeholder= "Enter a zipcode"/> <br /><br />
      
    
      <ContextButton />
    </div>
  );
}