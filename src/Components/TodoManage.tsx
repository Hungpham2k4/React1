import React from "react";
import FormTodo from "./FormTodo";

export default function TodoManage() {
  return (
    <div
      className="container p-5 m-5 rounded border border-1" style={{margin:"0 auto"}}
    >
      <h1 className="text-center">Danh sách công việc</h1>
     
      <FormTodo/>
    </div>
  );
}
