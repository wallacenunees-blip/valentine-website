function revealMessage() {
    document.getElementById('coverPage').classList.add('hidden');
    document.getElementById('messagePage').classList.remove('hidden');
}

function goBack() {
    const messagePage = document.getElementById('messagePage');
    const letterPage = document.getElementById('letterPage');
    const coverPage = document.getElementById('coverPage');

    if (!messagePage.classList.contains('hidden')) {
        messagePage.classList.add('hidden');
        coverPage.classList.remove('hidden');
    } else if (!letterPage.classList.contains('hidden')) {
        letterPage.classList.add('hidden');
        messagePage.classList.remove('hidden');
    }
}

function goNext() {
    document.getElementById('messagePage').classList.add('hidden');
    document.getElementById('letterPage').classList.remove('hidden');
}
