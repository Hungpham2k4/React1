import React, { useEffect, useState } from "react";
import type { TaskTypes } from "../utils/Types";
import ListTodo from "./ListTodo";

export default function FormTodo() {
  const [tasks, setTasks] = useState<TaskTypes[]>([]);
  // const [todo, setTodo] = useState<TaskTypes>({id:0, name:"", isCompleted:false});
  console.log(tasks);
  

  useEffect(()=>{
    const taskStorage = JSON.parse(localStorage.getItem("tasks") || "[]")
    console.log(taskStorage);
    
    setTasks(taskStorage)
  },[])



  return (
    <>
      <form className="d-flex" >
        <input
          className="form-control me-2"
          type="text"
          placeholder="Nhập tên công việc"
          aria-label="Nhập tên công việc"
        />
        <button className="btn btn-primary" type="submit">
          Thêm
        </button>
      </form>
      <p className="text-danger">Tên công việc không được phép để trống</p>

      <ListTodo listTodo={tasks} />
    </>
  );
}
