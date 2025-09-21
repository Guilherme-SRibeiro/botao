document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('saudacaoBtn');
    const mensagem = document.getElementById('mensagem');

    btn.addEventListener('click', function() {
        btn.classList.remove('double');
        mensagem.classList.remove('alerta');
        mensagem.textContent = 'Bem-vindo ao site!';
    });

    btn.addEventListener('dblclick', function() {
        btn.classList.add('double');
        mensagem.classList.add('alerta');
        mensagem.textContent = 'Você clicou duas vezes!';
        alert('Você está clicando duas vezes!');
    });
});
