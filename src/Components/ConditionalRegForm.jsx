import React, {useState} from 'react'

export default function ConditionalRegForm() {

    const [formData, setFormData] = useState({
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
      const [error, setError] = useState("");
    
      //Handle Input change

      const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
    
             
            // we can write like this also
    
            // const handleChange=(e)=>{
            //   const{name,value,type} = e.target;
            //  setFormdata({
            // ...formData,
            // [name]:value,
        });
      };

      //Validation function

      const validate = () =>{ 
        let newErrors = {};
        
        // Name

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    // Email

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    // Phone

    if (!formData.phoneNumber) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Phone must be 10 digits";
    }

    // Password

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (
      !/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).{8,}$/.test(formData.password)
    ) {
      newErrors.password =
        "Password must contain 8+ chars, uppercase, lowercase, number";
    }


     // Confirm Password

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Address

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    // City

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    // State

    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    // Country

    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }


    // Zip Code
    if (!formData.zipCode) {
      newErrors.zipCode = "Zip Code is required";
    } else if (!/^[0-9]{5,6}$/.test(formData.zipCode)) {
      newErrors.zipCode = "Invalid Zip Code";
    }


    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;


      }

      const handleSubmit =(e)=>{
        e.preventDefault();
        //console.log();
        if(!formData.name || !formData.email || !formData.phoneNumber || !formData.confirmPassword || !formData.address || !formData.city || !formData.state || !formData.country || !formData.zipCode){
            setError("All fields are required")
            return;
        }



        setError("");
      alert("form submitted successfully");
      console.log(formData);
      };

      

  return (
    <div>
     <form onSubmit={handleSubmit}>
      <h2>Multi-Field Registration Form</h2>
    {error && <h3 style={{color:"red"}}>{error}</h3>}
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
