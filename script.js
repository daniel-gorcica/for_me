const storageKey = 'daniel-gorcica-book-list';

const initialBooks = [
    { title: 'Jáma a kyvadlo', author: 'Edgar Allan Poe' },
    { title: 'Kulička', author: 'Guy de Maupassant' },
    { title: 'Malý princ', author: 'Antoine de Saint-Exupéry' },
    { title: 'Kytice', author: 'Karel Jaromír Erben' },
    { title: 'Lakomec', author: 'Molière' },
    { title: 'Muž, který sázel stromy', author: 'Jean Giono' },
    { title: 'Romeo a Julie', author: 'William Shakespeare' },
    { title: 'Spalovač mrtvol', author: 'Ladislav Fuks' },
    { title: 'Stařec a moře', author: 'Ernest Hemingway' },
    { title: 'Obraz Doriana Greye', author: 'Oscar Wilde' },
    { title: 'O myších a lidech', author: 'John Steinbeck' },
    { title: 'Maryša', author: 'bratři Mrštíkové' },
];

const form = document.querySelector('#book-form');
const titleInput = document.querySelector('#book-title');
const authorInput = document.querySelector('#book-author');
const bookList = document.querySelector('#book-list');
const bookCount = document.querySelector('#book-count');
const listCount = document.querySelector('#list-count');

function loadBooks() {
    const savedBooks = localStorage.getItem(storageKey);

    if (savedBooks === null) {
        localStorage.setItem(storageKey, JSON.stringify(initialBooks));
        return [...initialBooks];
    }

    const parsedBooks = JSON.parse(savedBooks);
    if (!Array.isArray(parsedBooks) || !parsedBooks.every(
        (book) => book && typeof book.title === 'string' && typeof book.author === 'string'
    )) {
        throw new Error('Uložený seznam knih nemá správný formát.');
    }

    return parsedBooks;
}

let books = loadBooks();

function saveBooks() {
    localStorage.setItem(storageKey, JSON.stringify(books));
}

function renderBooks() {
    bookList.replaceChildren();
    bookCount.textContent = books.length;
    listCount.textContent = books.length;

    if (books.length === 0) {
        const emptyState = document.createElement('li');
        emptyState.className = 'empty-state';

        const mark = document.createElement('span');
        mark.className = 'empty-mark';
        mark.setAttribute('aria-hidden', 'true');
        mark.textContent = '+';

        const heading = document.createElement('h3');
        heading.textContent = 'Seznam zatím čeká na první knihu';

        const message = document.createElement('p');
        message.textContent = 'Přidej svůj první titul pomocí formuláře.';

        emptyState.append(mark, heading, message);
        bookList.append(emptyState);
        return;
    }

    books.forEach((book, index) => {
        const item = document.createElement('li');
        item.className = 'book-card';

        const number = document.createElement('span');
        number.className = 'book-number';
        number.textContent = String(index + 1).padStart(2, '0');

        const info = document.createElement('div');
        info.className = 'book-info';

        const title = document.createElement('h3');
        title.textContent = book.title;

        const author = document.createElement('p');
        author.textContent = book.author;
        info.append(title, author);

        const removeButton = document.createElement('button');
        removeButton.className = 'delete-button';
        removeButton.type = 'button';
        removeButton.setAttribute('aria-label', `Odebrat ${book.title}`);
        removeButton.title = 'Odebrat knihu';

        const removeMark = document.createElement('span');
        removeMark.setAttribute('aria-hidden', 'true');
        removeMark.textContent = '×';
        removeButton.append(removeMark);
        removeButton.addEventListener('click', () => {
            books.splice(index, 1);
            saveBooks();
            renderBooks();
        });

        item.append(number, info, removeButton);
        bookList.append(item);
    });
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();

    titleInput.setCustomValidity(title ? '' : 'Zadej název knihy.');
    authorInput.setCustomValidity(author ? '' : 'Zadej jméno autora.');
    if (!form.reportValidity()) {
        return;
    }

    books.push({ title, author });
    saveBooks();
    renderBooks();
    form.reset();
});

titleInput.addEventListener('input', () => titleInput.setCustomValidity(''));
authorInput.addEventListener('input', () => authorInput.setCustomValidity(''));

renderBooks();
