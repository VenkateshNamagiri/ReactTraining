import React,{useState} from 'react'

export default function RegForm() {
  const [formData, setFormdata] = useState({
        name: "",
        email: "",
        phoneNumber: "",
        password: "",
        confirmPassword: "",
        address: "",
        city: "",
        state: "",
        country: "",
        zipCode: "",
  });

 
  const handleChange=(e)=>{
    setFormdata({
        ...formData,
        [e.target.name]:e.target.value

         
        // we can write like this also

        // const handleChange=(e)=>{
        //   const{name,value} = e.target;
        //  setFormdata({
        // ...formData,
        // [name]:value,
    });
  };

  const handleSubmit =(e)=>{
        e.preventDefault();
        //console.log("hello");
      };
  
  
    return (
    <div>
      <form onSubmit={handleSubmit}>
       <h2>Multi-Field Form</h2>
       
       <label htmlFor="">Name: </label>
       < input 
       type="text" 
       name="name"
        value={formData.name} 
        onChange={handleChange} 
        placeholder= "Enter a name"
        /> <br /><br />

        <label htmlFor="">Email: </label>
        < input 
        type="text" 
        name="email"
        value={formData.email} 
        onChange={handleChange} 
        placeholder= "Enter a Email"
        /><br /><br />


        <label htmlFor="">Phone Number: </label>
       < input 
       type="text"
       name="phoneNumber"
        value={formData.phoneNumber} 
        onChange={handleChange} 
        placeholder= "Enter a phone number"
        /> <br /><br />

        <label htmlFor="">Password: </label>
       < input 
       type="password" 
       name="password"
        value={formData.password} 
        onChange={handleChange} 
        placeholder= "Enter a Password"
        /> <br /><br />

        <label htmlFor="">Confirm Password: </label>
       < input 
       type="password" 
       name="confirmPassword"
        value={formData.confirmPassword} 
        onChange={handleChange} 
        placeholder= "Enter a confirm password"
        /> <br /><br />

        <label htmlFor="">Address: </label>
       < input 
       type="text" 
       name="address"
        value={formData.address} 
        onChange={handleChange} 
        placeholder= "Enter a address"
        /> <br /><br />

        <label htmlFor="">City: </label>
       < input 
       type="text" 
       name="city"
        value={formData.city} 
        onChange={handleChange} 
        placeholder= "Enter a city"
        /> <br /><br />

        <label htmlFor="">State: </label>
       < input 
       type="text" 
       name="state"
        value={formData.state} 
        onChange={handleChange} 
        placeholder= "Enter a state"
        /> <br /><br />

        <label htmlFor="">Country: </label>
       < input 
       type="text" 
       name="country"
        value={formData.country} 
        onChange={handleChange} 
        placeholder= "Enter a country"
        /> <br /><br />

        <label htmlFor="">Zip Code: </label>
       < input 
       type="text" 
       name="zipCode"
        value={formData.zipCode} 
        onChange={handleChange} 
        placeholder= "Enter a zipcode"
        /> <br /><br />
        <button type="submit">submit</button>
        </form>
    </div>
  )
}


