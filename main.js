const users={}
for (let i =1 ; i <=10; i++) {
   const name=prompt(`Введите имя${i}:`)
   const age=prompt(`Введите возраст${i}:`)
    users[`Пользователь-${i}`]={
        Имя:name,
        Возраст:age
    }
    console.log(`Пользователь-${i}`);
    console.log(`Имя-${name}`);
    console.log(`Возраст-${age}`);
    
}
console.log(users);
