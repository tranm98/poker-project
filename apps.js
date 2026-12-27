document.addEventListener('DOMContentLoaded', function () {
    const table = document.querySelector('table');

    let isDragging = false;

    table.addEventListener("mousedown", function(event){
        isDragging = true;
    });

    table.addEventListener("mouseup", function(event){
        isDragging = false;
    });

    table.addEventListener("mousemove", function(event){
        if (isDragging && event.target.id.startsWith('hand')) {
            toggleHighlight(event.target);
        }
    });


    table.addEventListener('click', function(event){
        toggleHighlight(event.target);
    });

    function toggleHighlight(cell) {
        if (cell.classList.contains('highlighted')) {
            cell.classList.remove('highlighted');
        } else {
            cell.classList.add('highlighted');
        }
    }
});