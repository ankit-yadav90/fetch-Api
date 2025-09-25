fetch('https://randomuser.me/api/',)
.then((rowdata) => rowdata.json())
.then((data) => console.log(data));