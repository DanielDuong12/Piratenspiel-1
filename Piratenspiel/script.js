let frame= 0;
let state= 'IDLE';

const ATTACK= 'ATTACK';
const WALK= 'WALK';

setInterval(moveCharacter,100);

function moveCharacter() {
pirate.src = `img/Character/2/2_entity_000_${state}_00${frame}.png`
frame++

if (frame==7)
    frame=0
}

function setState(newState) {
    frame = 0;
    state = newState;
}