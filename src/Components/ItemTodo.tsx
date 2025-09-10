import React from "react";
import ButtonItem from "./ButtonItem";
import type { TaskTypes } from "../utils/Types";

export default function ItemTodo({item}: {item: TaskTypes}) {
  const {id, name, isCompleted} = item
  return (
    <>
      <li className="list-group-item d-flex justify-content-between align-items-center mb-2">
        <div>
          <input
            className="form-check-input me-1"
            type="checkbox"
            defaultValue=""
            aria-label="..."
          />
          <label htmlFor="">{name}</label>
        </div>

       <ButtonItem/>
      </li>
      
    </>
  );
}
