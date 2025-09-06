$(document).ready(function () {
    // Adicionar nova tarefa
    $('form').on('submit', function (e) {
        e.preventDefault();

        const nomeTarefa = $('#tarefa-nova').val();

        if (nomeTarefa.trim() !== '') {
            const novaTarefa = $(`<li>${nomeTarefa}</li>`);
            $('#lista-tarefas').append(novaTarefa);
            $('#tarefa-nova').val('');
        }
    });

    // Marcar como concluída ao clicar
    $('#lista-tarefas').on('click', 'li', function () {
        $(this).toggleClass('concluida');
    });
});
