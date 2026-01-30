const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");

function tasodif() {
    const son = Math.round(Math.random() * 3);
    if(son === 0) {
        rock.style.display = 'inline';
        paper.style.display = 'none';
        scissors.style.display = 'none';
    } else if(son === 1) {
        rock.style.display = 'none';
        paper.style.display = 'inline';
        scissors.style.display = 'none';
    } else {
        rock.style.display = 'none';
        paper.style.display = 'none';
        scissors.style.display = 'inline';
    }
}