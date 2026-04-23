$('#button').click(function(){
    $('#div')
    .animate({width:"300px"})
    .css('background-color','green')
    .slideUp()
    .delay(2000)
    .slideDown();
});