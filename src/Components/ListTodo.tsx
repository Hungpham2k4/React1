import React from "react";
import ItemTodo from "./ItemTodo";
import type { TaskTypes } from "../utils/Types";



export default function ListTodo({listTodo}: {listTodo: TaskTypes[]}) {
  console.log("listTodo", listTodo);
  
  return (
    <>
      <ul className="list-group">
        {listTodo.map((todo)=> <ItemTodo key={todo.id} item={todo}/>)}
      </ul>
      <p className="p-2" style={{ backgroundColor: "rgb(253 253 253 / 62%)" }}>
        Công việc đã hoàn thành: <strong>0/4</strong>
      </p>
    </>
  );
}
