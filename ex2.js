let tasks = JSON.parse(localStorage.getItem("tasks")) || [
    {
        id: 1,
        content: "Learn Javascript Session 01",
        dueDate: "2023-04-17",
        status: "Pending",
        assignedTo: "Anh Bách"
    },
    {
        id: 2,
        content: "Learn Javascript Session 2",
        dueDate: "2023-04-17",
        status: "Pending",
        assignedTo: "Lâm"
    },
    {
        id: 3,
        content: "Learn CSS Session 1",
        dueDate: "2023-04-17",
        status: "Pending",
        assignedTo: "Hiếu Ci ớt ớt"
    }
];

let taskList = document.getElementById("taskList");
let btnSubmit = document.getElementById("btnSubmit");

let editId = null;

function saveData() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        taskList.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${task.content}</td>
                <td>${task.dueDate}</td>
                <td>${task.status}</td>
                <td>${task.assignedTo}</td>
                <td>
                    <button
                        class="btn-edit"
                        onclick="editTask(${task.id})">
                        Sửa
                    </button>

                    <button
                        class="btn-delete"
                        onclick="deleteTask(${task.id})">
                        Xóa
                    </button>
                </td>
            </tr>
        `;
    });
}

render();

btnSubmit.addEventListener("click", function() {

    let content = document.getElementById("content").value.trim();
    let dueDate = document.getElementById("dueDate").value;
    let status = document.getElementById("status").value;
    let assignedTo = document.getElementById("assignedTo").value.trim();

    if (
        content === "" ||
        dueDate === "" ||
        status === "" ||
        assignedTo === ""
    ) {
        alert("Vui lòng nhập đầy đủ thông tin");
        return;
    }

    if (editId === null) {

        let newTask = {
            id: Date.now(),
            content,
            dueDate,
            status,
            assignedTo
        };

        tasks.push(newTask);

    } else {

        let index = tasks.findIndex(
            task => task.id === editId
        );

        tasks[index].content = content;
        tasks[index].dueDate = dueDate;
        tasks[index].status = status;
        tasks[index].assignedTo = assignedTo;

        editId = null;
        btnSubmit.textContent = "Submit";
    }

    saveData();
    render();

    document.getElementById("content").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("status").value = "";
    document.getElementById("assignedTo").value = "";
});

function deleteTask(id) {

    let index = tasks.findIndex(
        task => task.id === id
    );

    tasks.splice(index, 1);

    saveData();
    render();
}

function editTask(id) {

    let task = tasks.find(
        task => task.id === id
    );

    document.getElementById("content").value = task.content;
    document.getElementById("dueDate").value = task.dueDate;
    document.getElementById("status").value = task.status;
    document.getElementById("assignedTo").value = task.assignedTo;

    editId = id;

    btnSubmit.textContent = "Update";
}