let score = 0;
let attempts = 0;

document.querySelectorAll('.food').forEach(food => {
    food.draggable = true;
    food.addEventListener('dragstart', e => {
        e.dataTransfer.setData('animal', food.dataset.animal);
    });
});

document.querySelectorAll('.animal').forEach(animal => {
    animal.addEventListener('dragover', e => e.preventDefault());
    animal.addEventListener('drop', e => {
        e.preventDefault();
        let draggedAnimal = e.dataTransfer.getData('animal');
        attempts++;
        document.getElementById('attemptsValue').textContent = attempts;
        if (draggedAnimal === animal.dataset.animal) {
            animal.classList.add('correct');
            score++;
            document.getElementById('scoreValue').textContent = score;
            document.getElementById('correctSound').play();
        } else {
            animal.classList.add('wrong');
            document.getElementById('wrongSound').play();
        }
    });
});

function resetGame() {
    score = 0;
    attempts = 0;
    document.getElementById('scoreValue').textContent = score;
    document.getElementById('attemptsValue').textContent = attempts;
    document.querySelectorAll('.animal').forEach(a => {
        a.classList.remove('correct', 'wrong');
    });
}
