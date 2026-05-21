import React from 'react'

export default function Profile({Name,age,Email,Role,Location,Phone,company}) {
  return (
    <div>
      <h2>User Profile Data</h2>
      <h3>1.Name = {Name}</h3>
      <h3>2.age = {age}</h3>
      <h3>3.Email = {Email}</h3>
      <h3>4.Role = {Role}</h3>
      <h3>5.Location = {Location}</h3>
      <h3>6.Phone = {Phone}</h3>
      <h3>7.company = {company}</h3>
    </div>
  )
}
