import React from 'react'
import { Link, Outlet } from "react-router-dom";

export default function Services() {
  return (
    <div>
      <h2>Services Component</h2>
      <div className="sub-header">
        <Link to={"WebDev"}>WebDev</Link>
        <Link to={"AppDev"}>AppDev</Link>
        <Link to={"UIdesign"}>UIdesign</Link>
      </div>
      <Outlet />
    </div>
  )
}
