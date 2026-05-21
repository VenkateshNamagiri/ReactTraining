import React,{useContext} from "react";
import ContextField from "./ContextField";
import { Pass } from "../App";

export default function ContextForm() {
    const {theme}=useContext(Pass)
  return (
    <div className={theme}>
      <h2>Registration Form</h2>
      <ContextField />
    </div>
  );
}