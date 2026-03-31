// JavaScript Document
$('#page-top').click(function () {
    $('body,html').animate({
        scrollTop: 0
    }, 1500);
    return false;
});

$(".openbtn").click(function () {
	$(this).toggleClass('active');
    $("#g-nav").toggleClass('panelactive');
});

$("#g-nav a").click(function () {
    $(".openbtn").removeClass('active');
    $("#g-nav").removeClass('panelactive');
});
