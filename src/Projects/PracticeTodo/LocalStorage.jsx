let todoValue = "reactTodo";

export const getLocalStorageTodoData = () => {
 const getValueData =  localStorage.getItem(todoValue)
     if(!getValueData) return[];
    return JSON.parse(getValueData)
}

export const setLocalStorageTodoData = (task) => {
    localStorage.setItem(todoValue,JSON.stringify(task))
}