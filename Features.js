$(document).ready(function() {
    $("body").css("display", "none");
    $("body").fadeIn(600);
});
$("a").click(function(event) {
    let link = $(this).attr("href");
    if (link && link.endsWith(".html")) {
        event.preventDefault();
        $("body").fadeOut(300, function() {
            window.location.href = link;
        });
    }
});
$(".resume-block").hover(
    function() {  
        $(this).css("transform", "scale(1.02)");
        $(this).css("box-shadow", "0 6px 16px rgba(0,0,0,0.15)");
    },
    function() {  
        $(this).css("transform", "scale(1)");
        $(this).css("box-shadow", "0 3px 10px rgba(0,0,0,0.08)");
    }
);