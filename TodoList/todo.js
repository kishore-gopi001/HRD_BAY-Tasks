function TaskGenerator() {
      const userinput = document.querySelector(".todoinput");
      const value = userinput.value.trim();

      if (value === "") {
        alert("Please enter a task!");
        return;
      }
      const taskDiv = document.createElement("div");
      taskDiv.classList.add("task");

      const taskText = document.createElement("span");
      taskText.textContent = value;

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("deleteBtn");

      deleteBtn.addEventListener("click", function() {
        taskDiv.remove(); 
      });

      taskDiv.appendChild(taskText);
      taskDiv.appendChild(deleteBtn);

      document.querySelector(".todoList").appendChild(taskDiv);

     
      userinput.value = "";
    }