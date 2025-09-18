// export default function ToDo({task,isDone}){
// return(
//     <li>Task: {task}</li>
// )
// }


// export default function ToDo({task,isDone}){
//     if(isDone === true){
//         return <li>Done : {task}</li>
//     }
//     else{
//         return <li>Do now : {task}</li>
//     }
// }

// coditional rendaring : 1
// export default function ToDo({task,isDone,time}){
//     const workTime = time ? time : 0;
//     if(isDone === true){
//         return <li>Done : {task} time: {workTime}</li>
//     }
//     return <li>To Be Done: {task}</li>
// }

// coditional rendaring : 2 ternary 
// condition ? true : false;
// export default function ToDo({task,isDone,time =0}){
//     return isDone ? <li>Done: {task} Total Time: {time}</li> : <li>Not Done: {task}</li>
// }

// coditional rendaring : 3 &&
// export default function ToDo({task,isDone,time =0}){
//     return isDone && <li>Done: {task} Total Time: {time}</li> 
// }

// coditional rendaring : 4 ||
// export default function ToDo({task,isDone,time =0}){
//     return isDone || <li>Not Done: {task} - Total Time: {time}</li> 
// }

 export default function ToDo({task,isDone,time}){
    const Time = time ? time : 0;
    let listTime;
    if(isDone === true){
        listTime = <li>Done:{task} | Time : {Time}</li>;
    }else{
    listTime = <li>To Be Done: {task}</li>
    }
    return listTime
}