document.addEventListener('DOMContentLoaded', () => {
  const titleEl = document.getElementById('title');
  const descEl = document.getElementById('description');
  const inputEl = document.getElementById('itemInput');
  const addBtn = document.getElementById('addBtn');
  const toggleBtn = document.getElementById('toggleBtn');
  const clearBtn = document.getElementById('clearBtn');
  const itemsList = document.getElementById('itemsList');
  const counterEl = document.getElementById('counter');

  var itemCount = 0;
  let isListVisible = true;
  const MAX_ITEMS = 5;

  if (MAX_ITEMS > 0) {
    descEl.textContent += ` You can add up to ${MAX_ITEMS} items.`;
  }

  function createListItem(text) {
    const li = document.createElement('li');
    li.appendChild(document.createTextNode(text));
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';
    removeBtn.addEventListener('click', () => removeItem(li));
    li.appendChild(removeBtn);
    return li;
  }

  function addItem() {
    const text = inputEl.value.trim();
    if (text === '' || itemCount >= MAX_ITEMS) return;
    itemsList.appendChild(createListItem(text));
    itemCount++;
    updateCounter();
    inputEl.value = '';
  }

  function removeItem(liElement) {
    if (itemsList.contains(liElement)) {
      itemsList.removeChild(liElement);
      itemCount = Math.max(0, itemCount - 1);
      updateCounter();
    }
  }

  function updateCounter() {
    counterEl.textContent = itemCount;
    addBtn.disabled = itemCount >= MAX_ITEMS;
  }

  const initialItems = ['Milk', 'Bread', 'Eggs'];
  for (let i = 0; i < initialItems.length; i++) {
    itemsList.appendChild(createListItem(initialItems[i]));
    itemCount++;
  }
  updateCounter();

  for (const li of itemsList.querySelectorAll('li')) {
    console.log('Item:', li.childNodes[0].nodeValue);
  }

  let demo = 0;
  while (demo < 2) {
    console.log('While loop demo', demo);
    demo++;
  }

  titleEl.addEventListener('click', () => {
    titleEl.textContent = 'You clicked the title!';
  });

  toggleBtn.addEventListener('click', () => {
    isListVisible = !isListVisible;
    itemsList.style.display = isListVisible ? '' : 'none';
    toggleBtn.textContent = isListVisible ? 'Hide List' : 'Show List';
  });

  clearBtn.addEventListener('click', () => {
    while (itemsList.firstChild) itemsList.removeChild(itemsList.firstChild);
    itemCount = 0;
    updateCounter();
  });

  addBtn.addEventListener('click', addItem);
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addItem();
  });
});
