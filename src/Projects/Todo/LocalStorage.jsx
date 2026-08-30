let todoData ="reactTodo";

export const getLocalStorageTodoData = () => {
     const getData = localStorage.getItem(todoData)
       if(!getData) return[];
       return JSON.parse(getData)
}

export const setLocalStorageTodoData = (task) => {
      localStorage.setItem(todoData,JSON.stringify(task))
}
