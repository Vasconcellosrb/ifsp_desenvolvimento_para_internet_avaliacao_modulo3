$(document).ready(function() {
    // Implementa "Smooth Scrolling" nos links da Navbar
    $('a.nav-link, a.dropdown-item').on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            
            var hash = this.hash;

            // Anima o corpo para rolar até o respectivo ID (compensando o menu fixo superior)
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70
            }, 800, function(){
                window.location.hash = hash;
            });
        }
    });
});