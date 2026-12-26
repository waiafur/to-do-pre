let items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const templateElement = document.getElementById("to-do__item-template");
const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
	const savedTasks = localStorage.getItem("tasks");

	if (savedTasks) {
		return JSON.parse(savedTasks);
	}

	return items;
}

function createItem(item) {
	const clone = templateElement.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	textElement.textContent = item;

	deleteButton.addEventListener("click", function () {
		clone.remove();

		const items = getTasksFromDOM();
		saveTasks(items);
	});

	duplicateButton.addEventListener("click", function () {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);

		listElement.prepend(newItem);

		const items = getTasksFromDOM();
		saveTasks(items);
	});

	editButton.addEventListener("click", function () {
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("blur", function () {
		textElement.setAttribute("contenteditable", "false");

		const items = getTasksFromDOM();
		saveTasks(items);
	});

	textElement.addEventListener("keydown", function (event) {
		if (event.key === "Enter") {
			event.preventDefault();
			textElement.blur();
		}
	});

	return clone;
}

function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
	const tasks = [];

	itemsNamesElements.forEach(function (itemNameElement) {
		tasks.push(itemNameElement.textContent);
	});

	return tasks;
}

function saveTasks(tasks) {
	localStorage.setItem("tasks", JSON.stringify(tasks));
}

function handleFormSubmit(event) {
	event.preventDefault();

	const item = inputElement.value.trim();

	if (!item) {
		return;
	}

	const newItem = createItem(item);

	listElement.prepend(newItem);
	inputElement.value = "";

	items = getTasksFromDOM();
	saveTasks(items);
}

formElement.addEventListener("submit", handleFormSubmit);

items = loadTasks();

items.forEach(function (item) {
	listElement.append(createItem(item));
});
